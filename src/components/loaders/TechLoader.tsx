"use client";

import React from "react";
import { motion } from "framer-motion";

export function TechLoader() {
  const lineVariants = {
    hidden: { pathLength: 0, opacity: 0.1 },
    visible: {
      pathLength: 1,
      opacity: [0.1, 1, 0.1],
      transition: {
        pathLength: { duration: 2, ease: "easeInOut" as const, repeat: Infinity },
        opacity: { duration: 2, ease: "easeInOut" as const, repeat: Infinity },
      },
    },
  };

  return (
    <div className="flex flex-col items-center justify-center space-y-6">
      <div className="relative w-48 h-48 flex items-center justify-center">
        {/* Glow behind the chip */}
        <motion.div
          className="absolute w-24 h-24 rounded-full bg-foreground/10 blur-xl"
          animate={{
            scale: [1, 1.4, 1],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />

        <svg
          viewBox="0 0 100 100"
          className="w-full h-full stroke-foreground fill-none stroke-[1.5]"
        >
          {/* Central Microchip */}
          <motion.rect
            x="38"
            y="38"
            width="24"
            height="24"
            rx="3"
            strokeWidth="2"
            animate={{
              stroke: ["rgba(255,255,255,0.4)", "rgba(255,255,255,1)", "rgba(255,255,255,0.4)"],
              scale: [0.98, 1.02, 0.98],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="dark:stroke-white stroke-black"
          />
          <rect x="44" y="44" width="12" height="12" rx="1" strokeWidth="1" className="opacity-50" />

          {/* Circuit Traces */}
          {/* Top Left */}
          <motion.path
            d="M 38 42 L 20 42 L 15 37"
            variants={lineVariants}
            initial="hidden"
            animate="visible"
          />
          <circle cx="15" cy="37" r="2" className="fill-foreground stroke-none" />

          {/* Top Right */}
          <motion.path
            d="M 62 42 L 80 42 L 85 37"
            variants={lineVariants}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.4 }}
          />
          <circle cx="85" cy="37" r="2" className="fill-foreground stroke-none" />

          {/* Bottom Left */}
          <motion.path
            d="M 38 58 L 20 58 L 15 63"
            variants={lineVariants}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.8 }}
          />
          <circle cx="15" cy="63" r="2" className="fill-foreground stroke-none" />

          {/* Bottom Right */}
          <motion.path
            d="M 62 58 L 80 58 L 85 63"
            variants={lineVariants}
            initial="hidden"
            animate="visible"
            transition={{ delay: 1.2 }}
          />
          <circle cx="85" cy="63" r="2" className="fill-foreground stroke-none" />

          {/* Top Straight */}
          <motion.path
            d="M 50 38 L 50 18"
            variants={lineVariants}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.2 }}
          />
          <circle cx="50" cy="18" r="2" className="fill-foreground stroke-none" />

          {/* Bottom Straight */}
          <motion.path
            d="M 50 62 L 50 82"
            variants={lineVariants}
            initial="hidden"
            animate="visible"
            transition={{ delay: 1.0 }}
          />
          <circle cx="50" cy="82" r="2" className="fill-foreground stroke-none" />
        </svg>
      </div>

      <div className="text-center">
        <h2 className="font-mono text-xl tracking-[0.2em] text-foreground uppercase">
          SYSTEM_CORE
        </h2>
        <p className="font-mono text-[9px] uppercase tracking-[0.4em] text-muted mt-2">
          Initializing iOS Tech Ecosystem
        </p>
      </div>
    </div>
  );
}
