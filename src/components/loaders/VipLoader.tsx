"use client";

import React from "react";
import { motion } from "framer-motion";

export function VipLoader() {
  const crownVariants = {
    hidden: { pathLength: 0, opacity: 0 },
    visible: {
      pathLength: 1,
      opacity: 1,
      transition: {
        pathLength: { duration: 1.8, ease: "easeInOut" as const, repeat: Infinity },
        opacity: { duration: 0.5 },
      },
    },
  };

  return (
    <div className="flex flex-col items-center justify-center space-y-6">
      <div className="relative w-48 h-48 flex items-center justify-center">
        {/* Golden Radial Glow */}
        <motion.div
          className="absolute w-28 h-28 rounded-full bg-amber-500/10 blur-2xl"
          animate={{
            scale: [0.9, 1.2, 0.9],
            opacity: [0.4, 0.7, 0.4],
          }}
          transition={{
            duration: 2.2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />

        <svg
          viewBox="0 0 100 100"
          className="w-full h-full stroke-amber-500 dark:stroke-amber-400 fill-none stroke-[1.5]"
        >
          {/* Luxury Crown SVG Path */}
          <motion.path
            d="M 15 75 L 25 35 L 40 55 L 50 25 L 60 55 L 75 35 L 85 75 Z"
            variants={crownVariants}
            initial="hidden"
            animate="visible"
            strokeLinejoin="round"
            strokeLinecap="round"
          />
          {/* Crown Base details */}
          <motion.path
            d="M 15 75 L 85 75"
            variants={crownVariants}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.2 }}
          />
          <motion.circle
            cx="50"
            cy="21"
            r="2"
            className="fill-amber-500 dark:fill-amber-400 stroke-none"
            animate={{ scale: [0.8, 1.3, 0.8] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          />
          <motion.circle
            cx="25"
            cy="31"
            r="1.5"
            className="fill-amber-500 dark:fill-amber-400 stroke-none"
            animate={{ scale: [1, 0.7, 1] }}
            transition={{ duration: 1.5, repeat: Infinity, delay: 0.3 }}
          />
          <motion.circle
            cx="75"
            cy="31"
            r="1.5"
            className="fill-amber-500 dark:fill-amber-400 stroke-none"
            animate={{ scale: [1, 0.7, 1] }}
            transition={{ duration: 1.5, repeat: Infinity, delay: 0.6 }}
          />
        </svg>
      </div>

      <div className="text-center">
        <h2 className="font-serif italic text-2xl tracking-[0.25em] text-amber-600 dark:text-amber-400 uppercase">
          VIP Salon
        </h2>
        <p className="font-sans text-[9px] uppercase tracking-[0.4em] text-muted mt-2">
          Bespoke Footwear Ecosystems
        </p>
      </div>
    </div>
  );
}
