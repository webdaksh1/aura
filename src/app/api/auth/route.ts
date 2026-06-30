import { NextRequest, NextResponse } from "next/server";
import { signToken, sanitizeInput } from "@/lib/security";
import { rateLimit, getClientIp } from "@/lib/rateLimit";

export async function POST(req: NextRequest) {
  // 1. Rate Limiting Check
  const ip = getClientIp(req);
  const limitRes = rateLimit(ip);
  if (!limitRes.success) {
    return NextResponse.json(
      { error: "Too many authentication requests. Try again later." },
      { 
        status: 429,
        headers: {
          "Retry-After": Math.ceil(limitRes.reset / 1000).toString(),
        }
      }
    );
  }

  try {
    const body = await req.json();
    const username = sanitizeInput(body.username || "");
    const password = sanitizeInput(body.password || "");

    // Mock verification (Admin Credentials)
    if (username === "admin" && password === "securepass") {
      const token = signToken({ username, role: "admin" });

      const response = NextResponse.json({ success: true, message: "Authenticated successfully" });

      // Set JWT in secure HttpOnly Cookie
      response.cookies.set("auth_token", token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict",
        maxAge: 60 * 60 * 2, // 2 hours
        path: "/",
      });

      return response;
    }

    return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
  } catch {
    return NextResponse.json({ error: "Invalid request payload" }, { status: 400 });
  }
}

export async function DELETE() {
  const response = NextResponse.json({ success: true, message: "Logged out" });
  response.cookies.set("auth_token", "", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    expires: new Date(0),
    path: "/",
  });
  return response;
}
