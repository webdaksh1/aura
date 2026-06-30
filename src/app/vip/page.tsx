"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useApp } from "@/context/AppContext";
import { PRODUCTS } from "@/lib/products";
import { PageTransition } from "@/components/transitions/PageTransition";
import { MagneticButton } from "@/components/ui/MagneticButton";

export default function VipPage() {
  const { setDepartment, addToCart } = useApp();
  const [activeCategory, setActiveCategory] = useState<"all" | "Heels" | "Boots" | "Mens Shoes" | "Sneakers">("all");

  useEffect(() => {
    setDepartment("vip");
  }, [setDepartment]);

  const vipProducts = PRODUCTS.filter((p) => p.department === "vip");

  // Filtering footwear
  const filteredProducts = vipProducts.filter((product) => {
    if (activeCategory === "all") return true;
    return product.category === activeCategory;
  });

  return (
    <PageTransition>
      <div className="dept-apparel min-h-screen bg-background text-foreground transition-colors duration-500 pb-20">
        {/* Banner Section */}
        <section className="relative h-[48vh] flex flex-col justify-end p-8 md:p-16 border-b border-double border-amber-500/20 overflow-hidden bg-gradient-to-b from-amber-500/5 to-transparent">
          {/* Subtle gold lines background */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(245,158,11,0.05),transparent)] pointer-events-none" />
          <div className="absolute inset-0 opacity-15 bg-[url('https://images.unsplash.com/photo-1543163521-1bf539c55dd2?q=80&w=1200&auto=format&fit=crop')] bg-cover bg-center" />

          <div className="relative z-20 max-w-4xl">
            <span className="text-[10px] uppercase tracking-[0.4em] text-amber-600 dark:text-amber-400 font-serif block mb-3 font-semibold">
              // Bespoke Footwear & Stilettos Salon
            </span>
            <h1 className="text-4xl md:text-6xl font-light uppercase tracking-[0.15em] text-foreground font-serif">
              VIP <span className="text-amber-600 dark:text-amber-400 font-normal italic font-serif">Footwear</span>
            </h1>
            <p className="mt-4 text-xs text-muted max-w-xl font-light leading-relaxed font-sans">
              Thirty-two meticulously engineered silhouettes. Elevating patent stilettos, hand-burnished wholecut calfskin oxfords, and structured leather boots for the discerning curator.
            </p>
          </div>
        </section>

        {/* Content Section */}
        <section className="max-w-7xl mx-auto px-6 py-12">
          {/* Custom Luxury Footwear Category Filter */}
          <div className="flex flex-wrap gap-4 items-center justify-start border-b border-border/40 pb-8 mb-12">
            <button
              onClick={() => setActiveCategory("all")}
              className={`px-4 py-2 text-[10px] uppercase tracking-widest font-bold border rounded-full transition-all duration-300 ${
                activeCategory === "all"
                  ? "bg-amber-600 border-amber-600 text-white"
                  : "bg-transparent border-border/80 text-foreground hover:border-amber-600"
              }`}
            >
              All Footwear
            </button>
            <button
              onClick={() => setActiveCategory("Heels")}
              className={`px-4 py-2 text-[10px] uppercase tracking-widest font-bold border rounded-full transition-all duration-300 ${
                activeCategory === "Heels"
                  ? "bg-amber-600 border-amber-600 text-white"
                  : "bg-transparent border-border/80 text-foreground hover:border-amber-600"
              }`}
            >
              Stilettos & Heels
            </button>
            <button
              onClick={() => setActiveCategory("Boots")}
              className={`px-4 py-2 text-[10px] uppercase tracking-widest font-bold border rounded-full transition-all duration-300 ${
                activeCategory === "Boots"
                  ? "bg-amber-600 border-amber-600 text-white"
                  : "bg-transparent border-border/80 text-foreground hover:border-amber-600"
              }`}
            >
              Bespoke Boots
            </button>
            <button
              onClick={() => setActiveCategory("Mens Shoes")}
              className={`px-4 py-2 text-[10px] uppercase tracking-widest font-bold border rounded-full transition-all duration-300 ${
                activeCategory === "Mens Shoes"
                  ? "bg-amber-600 border-amber-600 text-white"
                  : "bg-transparent border-border/80 text-foreground hover:border-amber-600"
              }`}
            >
              Classic Oxfords & Loafers
            </button>
            <button
              onClick={() => setActiveCategory("Sneakers")}
              className={`px-4 py-2 text-[10px] uppercase tracking-widest font-bold border rounded-full transition-all duration-300 ${
                activeCategory === "Sneakers"
                  ? "bg-amber-600 border-amber-600 text-white"
                  : "bg-transparent border-border/80 text-foreground hover:border-amber-600"
              }`}
            >
              Premium Trainers
            </button>
          </div>

          {/* Grid Layout with AnimatePresence for morphing filter listings */}
          <motion.div
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            <AnimatePresence mode="popLayout">
              {filteredProducts.map((product, index) => (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  key={product.id}
                  className="group relative flex flex-col justify-between bg-card border border-border/40 hover:border-amber-600/60 p-6 transition-all duration-500 rounded"
                >
                  <div>
                    {/* Portrait Frame with subtle gold shadow glow */}
                    <div className="relative aspect-[4/5] bg-foreground/5 overflow-hidden mb-6 border border-border/40 rounded">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover transition-transform duration-[1200ms] group-hover:scale-103"
                      />
                      <div className="absolute top-3 right-3 bg-amber-600 text-white border border-amber-500/20 px-3 py-1 text-[10px] font-bold tracking-widest rounded-sm shadow-sm">
                        ${product.price}
                      </div>
                    </div>

                    <span className="text-[9px] uppercase tracking-[0.2em] text-amber-600 dark:text-amber-400 font-serif font-bold">
                      // {product.category}
                    </span>
                    <h3 className="text-xl font-serif font-medium text-foreground tracking-wide mt-1">
                      {product.name}
                    </h3>
                    <p className="text-xs text-muted leading-relaxed mt-2 font-sans font-light">
                      {product.description}
                    </p>

                    {/* Features list */}
                    {product.features && (
                      <div className="mt-4 space-y-1">
                        {product.features.map((feature, i) => (
                          <div key={i} className="flex items-center space-x-2 text-[9px] text-muted">
                            <span className="w-1.5 h-[1px] bg-amber-600/60" />
                            <span>{feature}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="mt-8 pt-4 border-t border-border/40">
                    <MagneticButton
                      onClick={() =>
                        addToCart({
                          id: product.id,
                          name: product.name,
                          price: product.price,
                          image: product.image,
                          department: "vip",
                          quantity: 1,
                        })
                      }
                      className="w-full bg-foreground text-background dark:bg-amber-600 dark:text-white dark:hover:bg-amber-700 py-3 text-[9px] uppercase font-bold tracking-[0.25em]"
                    >
                      Acquire Footwear
                    </MagneticButton>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </section>
      </div>
    </PageTransition>
  );
}
