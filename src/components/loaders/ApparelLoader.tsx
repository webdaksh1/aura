"use client";

import React from "react";
import { motion } from "framer-motion";

export function ApparelLoader() {
  const pathVariants = {
    hidden: { pathLength: 0, opacity: 0 },
    visible: {
      pathLength: 1,
      opacity: 1,
      transition: {
        pathLength: { duration: 1.5, ease: "easeInOut" as const, repeat: Infinity },
        opacity: { duration: 0.5 },
      },
    },
  };

  return (
    <div className="flex flex-col items-center justify-center space-y-6">
      <div className="relative w-48 h-48 flex items-center justify-center">
        <svg
          viewBox="0 0 100 100"
          className="w-full h-full stroke-foreground fill-none"
        >
          {/* Weaving Threads */}
          <motion.path
            d="M 10 50 C 30 20, 40 80, 50 50 C 60 20, 70 80, 90 50"
            strokeWidth="1.5"
            variants={pathVariants}
            initial="hidden"
            animate="visible"
          />
          <motion.path
            d="M 50 10 C 20 30, 80 40, 50 50 C 20 60, 80 70, 50 90"
            strokeWidth="1"
            strokeDasharray="4 4"
            variants={pathVariants}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.3 }}
          />
          {/* Spool / Silhouette */}
          <motion.ellipse
            cx="50"
            cy="50"
            rx="12"
            ry="4"
            strokeWidth="1.5"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1.1, opacity: [0.3, 0.8, 0.3], transition: { duration: 2, repeat: Infinity } }}
          />
        </svg>
      </div>
      
      {/* Editorial subtitle */}
      <div className="text-center">
        <h2 className="font-serif italic text-2xl tracking-widest text-foreground uppercase">
          Weaving Collection
        </h2>
        <p className="font-sans text-[10px] uppercase tracking-[0.3em] text-muted mt-2">
          Tailoring The Sublime
        </p>
      </div>
    </div>
  );
}
