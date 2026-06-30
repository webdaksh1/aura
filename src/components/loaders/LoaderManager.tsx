"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useApp } from "@/context/AppContext";
import { ApparelLoader } from "./ApparelLoader";
import { KidsLoader } from "./KidsLoader";
import { TechLoader } from "./TechLoader";
import { VipLoader } from "./VipLoader";
import { ReserveLoader } from "./ReserveLoader";

export function LoaderManager() {
  const { isLoaderActive, loaderTarget } = useApp();

  const renderLoader = () => {
    switch (loaderTarget) {
      case "apparel":
        return <ApparelLoader />;
      case "kids":
        return <KidsLoader />;
      case "tech":
        return <TechLoader />;
      case "vip":
        return <VipLoader />;
      case "reserve":
        return <ReserveLoader />;
      default:
        // Default luxury monogram pulse for Home page transitions
        return (
          <div className="flex flex-col items-center justify-center space-y-6">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: [0.2, 1, 0.2], scale: [0.95, 1.05, 0.95] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              className="text-7xl font-serif tracking-[0.2em] font-light text-foreground"
            >
              A
            </motion.div>
            <div className="text-center">
              <h2 className="font-serif tracking-[0.3em] text-foreground text-sm uppercase">
                AURA LUXURY
              </h2>
              <p className="font-sans text-[9px] uppercase tracking-[0.4em] text-muted mt-2">
                Curating the Extraordinary
              </p>
            </div>
          </div>
        );
    }
  };

  return (
    <AnimatePresence>
      {isLoaderActive && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-background/95 backdrop-blur-md"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
          >
            {renderLoader()}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
