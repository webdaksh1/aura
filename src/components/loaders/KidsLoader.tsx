"use client";

import React from "react";
import { motion } from "framer-motion";

export function KidsLoader() {
  // SVG polygon paths for origami morphing
  const shapes = {
    triangle: "M50,15 L80,75 L20,75 Z",
    diamond: "M50,15 L80,50 L50,85 L20,50 Z",
    paperBoat: "M10,65 L35,55 L50,30 L65,55 L90,65 L50,75 Z",
    paperCrane: "M20,40 L50,15 L80,40 L50,75 L30,65 L20,40 Z"
  };

  return (
    <div className="flex flex-col items-center justify-center space-y-6">
      <div className="relative w-48 h-48 flex items-center justify-center">
        <svg
          viewBox="0 0 100 100"
          className="w-full h-full stroke-foreground fill-none stroke-[1.5]"
        >
          {/* Morphing Origami Base */}
          <motion.path
            animate={{
              d: [shapes.triangle, shapes.diamond, shapes.paperBoat, shapes.paperCrane, shapes.triangle],
            }}
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          
          {/* Inner Fold Lines */}
          <motion.path
            d="M50,15 L50,75"
            strokeWidth="1"
            strokeDasharray="2 3"
            animate={{
              opacity: [0.2, 0.8, 0.2],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
            }}
          />
          <motion.path
            d="M20,50 L80,50"
            strokeWidth="1"
            strokeDasharray="2 3"
            animate={{
              opacity: [0.8, 0.2, 0.8],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
            }}
          />
        </svg>
      </div>

      <div className="text-center">
        <h2 className="font-sans font-bold text-2xl tracking-[0.2em] text-foreground uppercase">
          Origami Sky
        </h2>
        <p className="font-sans text-[10px] uppercase tracking-[0.4em] text-muted mt-2">
          Exploring The Playful Universe
        </p>
      </div>
    </div>
  );
}
