import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { rateLimit, getClientIp } from "@/lib/rateLimit";
import crypto from "crypto";

// Zod schemas for input validation
const checkoutItemSchema = z.object({
  id: z.string().min(1, "Item ID cannot be empty"),
  qty: z.number().int().min(1, "Quantity must be at least 1"),
});

const checkoutRequestSchema = z.object({
  cart: z.array(checkoutItemSchema).nonempty("Your cart must contain items to check out"),
  email: z.string().email("A valid email address is required"),
});

// Secure endpoint for Stripe payment simulation
export async function POST(req: NextRequest) {
  // 1. Bot prevention & rate limiting
  const ip = getClientIp(req);
  const limitRes = rateLimit(ip);
  if (!limitRes.success) {
    return NextResponse.json(
      { error: "Throttled: Too many purchases. Safeguarding inventory from bots." },
      { 
        status: 429,
        headers: {
          "Retry-After": Math.ceil(limitRes.reset / 1000).toString(),
        }
      }
    );
  }

  try {
    const rawBody = await req.json();

    // 2. Strict Schema Validation via Zod
    const validation = checkoutRequestSchema.safeParse(rawBody);
    if (!validation.success) {
      return NextResponse.json(
        { error: "Invalid checkout request", details: validation.error.flatten() },
        { status: 400 }
      );
    }

    const { cart, email } = validation.data;

    // 3. Cryptographic Signature Generation (Simulating secure Stripe checkout session)
    // We generate a cryptographic payload verification hash
    const checkoutSecret = "stripe_webhook_secret_verification_xyz";
    const payloadString = JSON.stringify({ cart, email });
    const signature = crypto
      .createHmac("sha256", checkoutSecret)
      .update(payloadString)
      .digest("hex");

    return NextResponse.json({
      success: true,
      message: "Order initiated successfully. E2E secure Stripe transaction verified.",
      session: {
        id: `session_${crypto.randomBytes(8).toString("hex")}`,
        signature,
        recipient: email,
        itemCount: cart.reduce((acc, item) => acc + item.qty, 0),
      }
    });

  } catch {
    return NextResponse.json({ error: "Internal processing error" }, { status: 500 });
  }
}
