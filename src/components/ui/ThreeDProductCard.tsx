"use client";

import React, { useState } from "react";
import { motion, useMotionValue, useTransform, useSpring } from "framer-motion";
import { ShoppingBag } from "lucide-react";
import { MagneticButton } from "./MagneticButton";
import { Product } from "@/lib/products";

interface ThreeDProductCardProps {
  product: Product;
  onAddToCart: (product: any) => void;
  ctaText?: string;
  isHighEnd?: boolean;
}

export function ThreeDProductCard({
  product,
  onAddToCart,
  ctaText = "Acquire Piece",
  isHighEnd = false,
}: ThreeDProductCardProps) {
  // 1. Color Swatch Filter Engine
  const [selectedColor, setSelectedColor] = useState<"original" | "onyx" | "gold" | "crimson">("original");

  const getFilterStyle = () => {
    switch (selectedColor) {
      case "onyx":
        return "grayscale(1) brightness(0.8) contrast(1.1)";
      case "gold":
        return "sepia(0.7) saturate(1.5) hue-rotate(15deg) brightness(0.9)";
      case "crimson":
        return "sepia(0.5) saturate(2.2) hue-rotate(320deg) brightness(0.8)";
      default:
        return "none";
    }
  };

  // 2. 3D Tilt Perspective Engine
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Smooth springs for fluid virtual motion
  const springOptions = { damping: 20, stiffness: 200, mass: 0.5 };
  const springX = useSpring(x, springOptions);
  const springY = useSpring(y, springOptions);

  const rotateX = useTransform(springY, [-150, 150], [15, -15]);
  const rotateY = useTransform(springX, [-150, 150], [-15, 15]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    
    // Relative coordinates from center
    const mouseX = e.clientX - rect.left - width / 2;
    const mouseY = e.clientY - rect.top - height / 2;
    
    x.set(mouseX);
    y.set(mouseY);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      layout
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`group flex flex-col justify-between bg-card border rounded p-6 transition-all duration-500 hover:shadow-2xl relative ${
        isHighEnd
          ? "border-amber-500/30 hover:border-amber-500/80 bg-gradient-to-b from-amber-500/5 to-transparent"
          : "border-border/40 hover:border-foreground/80"
      }`}
      style={{
        perspective: 1000,
        transformStyle: "preserve-3d",
      }}
    >
      <div>
        {/* 3D Rotatable Portrait Frame with Loop Waving Model Motion */}
        <motion.div
          style={{
            rotateX,
            rotateY,
            transformStyle: "preserve-3d",
          }}
          className="relative aspect-[4/5] bg-foreground/5 overflow-hidden mb-6 border border-border/40 rounded shadow-md"
        >
          {/* Loop Waving Model Animation */}
          <motion.img
            src={product.image}
            alt={product.name}
            animate={{
              y: [0, -5, 0, 5, 0],
              skewX: [0, 0.5, 0, -0.5, 0],
            }}
            transition={{
              duration: 7,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            style={{
              filter: getFilterStyle(),
              transformStyle: "preserve-3d",
            }}
            className="w-full h-full object-cover transition-[filter] duration-700 ease-in-out scale-102"
          />

          {/* High-end badge */}
          <div className={`absolute top-3 right-3 border px-3 py-1 text-[10px] font-bold tracking-widest rounded-sm shadow-sm ${
            isHighEnd 
              ? "bg-amber-600 border-amber-500/30 text-white" 
              : "bg-background/80 backdrop-blur-sm border-border text-foreground"
          }`}>
            ${product.price.toLocaleString()}
          </div>
          
          {/* Dynamic 3D Tag */}
          <div 
            style={{ transform: "translateZ(30px)" }}
            className="absolute bottom-3 left-3 bg-black/60 backdrop-blur-md px-3 py-1 border border-white/10 rounded text-[9px] uppercase tracking-widest font-mono text-zinc-300 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          >
            [DRAG_TO_TILT_3D]
          </div>
        </motion.div>

        {/* Color Swatches */}
        <div className="flex items-center space-x-3 mb-4">
          <span className="text-[9px] uppercase tracking-wider text-muted font-bold">Palette:</span>
          <button
            onClick={() => setSelectedColor("original")}
            className={`w-3.5 h-3.5 rounded-full border transition-all ${
              selectedColor === "original" ? "border-foreground ring-2 ring-foreground/20 scale-110" : "border-border"
            }`}
            style={{ backgroundColor: "#8c8c8c" }}
            title="Original Fabric"
          />
          <button
            onClick={() => setSelectedColor("onyx")}
            className={`w-3.5 h-3.5 rounded-full border transition-all ${
              selectedColor === "onyx" ? "border-foreground ring-2 ring-foreground/20 scale-110" : "border-border"
            }`}
            style={{ backgroundColor: "#1c1c1c" }}
            title="Onyx Black Tint"
          />
          <button
            onClick={() => setSelectedColor("gold")}
            className={`w-3.5 h-3.5 rounded-full border transition-all ${
              selectedColor === "gold" ? "border-foreground ring-2 ring-foreground/20 scale-110" : "border-border"
            }`}
            style={{ backgroundColor: "#d4af37" }}
            title="Gold Reserve Tint"
          />
          <button
            onClick={() => setSelectedColor("crimson")}
            className={`w-3.5 h-3.5 rounded-full border transition-all ${
              selectedColor === "crimson" ? "border-foreground ring-2 ring-foreground/20 scale-110" : "border-border"
            }`}
            style={{ backgroundColor: "#991b1b" }}
            title="Crimson Red Tint"
          />
        </div>

        <span className={`text-[9px] uppercase tracking-[0.2em] font-bold ${
          isHighEnd ? "text-amber-600 dark:text-amber-400 font-serif" : "text-muted"
        }`}>
          {product.category}
        </span>
        <h3 className="text-xl font-serif font-medium text-foreground tracking-wide mt-1">
          {product.name}
        </h3>
        <p className="text-xs text-muted leading-relaxed mt-2 font-sans font-light">
          {product.description}
        </p>

        {/* Features specs list */}
        {product.features && (
          <div className="mt-4 space-y-1">
            {product.features.map((feature, i) => (
              <div key={i} className="flex items-center space-x-2 text-[9px] text-muted">
                <span className={`w-1.5 h-[1px] ${isHighEnd ? "bg-amber-600" : "bg-muted"}`} />
                <span>{feature}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="mt-8 pt-4 border-t border-border/40">
        <MagneticButton
          onClick={() =>
            onAddToCart({
              id: product.id,
              name: product.name,
              price: product.price,
              image: product.image,
              department: product.department,
              quantity: 1,
            })
          }
          className={`w-full py-3 text-[9px] uppercase font-bold tracking-[0.25em] ${
            isHighEnd
              ? "bg-amber-600 text-white hover:bg-amber-700 border-none"
              : "bg-foreground text-background"
          }`}
        >
          {ctaText}
        </MagneticButton>
      </div>
    </motion.div>
  );
}
