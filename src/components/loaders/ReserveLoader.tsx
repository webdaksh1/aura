"use client";

import React from "react";
import { motion } from "framer-motion";

export function ReserveLoader() {
  const lineVariants = {
    hidden: { pathLength: 0, opacity: 0.1 },
    visible: {
      pathLength: 1,
      opacity: [0.1, 1, 0.1],
      transition: {
        pathLength: { duration: 2.2, ease: "easeInOut" as const, repeat: Infinity },
        opacity: { duration: 2.2, ease: "easeInOut" as const, repeat: Infinity },
      },
    },
  };

  return (
    <div className="flex flex-col items-center justify-center space-y-6">
      <div className="relative w-48 h-48 flex items-center justify-center">
        {/* Shimmering Golden Glow */}
        <motion.div
          className="absolute w-24 h-24 rounded-full bg-yellow-500/10 blur-xl"
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: 2.5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />

        <svg
          viewBox="0 0 100 100"
          className="w-full h-full stroke-yellow-600 dark:stroke-yellow-400 fill-none stroke-[1]"
        >
          {/* Looping golden fabric waves */}
          <motion.path
            d="M 10 50 Q 25 20, 50 50 T 90 50"
            variants={lineVariants}
            initial="hidden"
            animate="visible"
          />
          <motion.path
            d="M 10 60 Q 25 30, 50 60 T 90 60"
            variants={lineVariants}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.4 }}
          />
          <motion.path
            d="M 10 40 Q 25 10, 50 40 T 90 40"
            variants={lineVariants}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.8 }}
          />
        </svg>
      </div>

      <div className="text-center">
        <h2 className="font-serif italic text-2xl tracking-[0.3em] text-yellow-600 dark:text-yellow-400 uppercase">
          Haute Couture
        </h2>
        <p className="font-sans text-[9px] uppercase tracking-[0.4em] text-muted mt-2">
          Entering Ultra-Luxury Reserve
        </p>
      </div>
    </div>
  );
}
