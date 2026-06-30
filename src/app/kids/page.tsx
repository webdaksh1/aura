"use client";

import React, { useEffect } from "react";
import { motion } from "framer-motion";
import { useApp } from "@/context/AppContext";
import { PRODUCTS } from "@/lib/products";
import { PageTransition } from "@/components/transitions/PageTransition";
import { MagneticButton } from "@/components/ui/MagneticButton";

export default function KidsPage() {
  const { setDepartment, addToCart } = useApp();

  useEffect(() => {
    setDepartment("kids");
  }, [setDepartment]);

  const kidsProducts = PRODUCTS.filter((p) => p.department === "kids");

  return (
    <PageTransition>
      <div className="dept-kids min-h-screen bg-background">
        {/* Banner Section */}
        <section className="relative h-[40vh] flex flex-col justify-end p-8 md:p-16 border-b border-dashed border-border/80 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent z-10" />
          <div className="absolute inset-0 opacity-20 bg-[url('https://images.unsplash.com/photo-1515488042361-404e9250afef?q=80&w=1200&auto=format&fit=crop')] bg-cover bg-center" />

          <div className="relative z-20 max-w-4xl">
            <span className="text-[10px] uppercase tracking-[0.3em] text-muted font-sans block mb-2">
              The Playful Universe
            </span>
            <h1 className="text-4xl md:text-5xl font-black uppercase tracking-normal text-foreground">
              Origami & Timber
            </h1>
            <p className="mt-4 text-xs text-muted font-sans max-w-xl font-light leading-relaxed">
              Heritage-quality timber blocks and refillable leather sketchbooks. Curating minimalist instruments of creativity for active young minds.
            </p>
          </div>
        </section>

        {/* Content Section */}
        <section className="max-w-7xl mx-auto px-6 py-12">
          {/* Subheader */}
          <div className="mb-12 border-b border-border/20 pb-4">
            <h2 className="text-xs uppercase tracking-[0.25em] text-muted font-bold">
              Artisan Instruments of Play
            </h2>
          </div>

          {/* Product Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {kidsProducts.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.15, duration: 0.6 }}
                className="group flex flex-col justify-between bg-card border border-border/60 hover:border-foreground/80 p-6 rounded transition-all duration-300"
              >
                <div>
                  {/* Square Image Box */}
                  <div className="relative aspect-square bg-foreground/5 overflow-hidden mb-6 border border-border/40 rounded">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-103"
                    />
                    <div className="absolute bottom-3 left-3 bg-background border border-border/80 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider">
                      ${product.price}
                    </div>
                  </div>

                  <span className="text-[9px] uppercase tracking-widest text-muted font-bold font-sans">
                    {product.category}
                  </span>
                  <h3 className="text-lg font-bold text-foreground mt-1 tracking-tight">
                    {product.name}
                  </h3>
                  <p className="text-xs text-muted leading-relaxed mt-2 font-sans font-light">
                    {product.description}
                  </p>

                  {/* Details */}
                  {product.features && (
                    <div className="mt-4 space-y-1">
                      {product.features.map((feature, i) => (
                        <div key={i} className="flex items-center space-x-2 text-[9px] text-muted">
                          <span className="w-1.5 h-1.5 rounded-full border border-muted/50" />
                          <span>{feature}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="mt-6 pt-4 border-t border-border/40">
                  <MagneticButton
                    onClick={() => addToCart({
                      id: product.id,
                      name: product.name,
                      price: product.price,
                      image: product.image,
                      department: "kids",
                      quantity: 1
                    })}
                    className="w-full border border-foreground bg-transparent text-foreground text-[9px] uppercase font-bold py-3 tracking-widest hover:bg-foreground hover:text-background transition-all duration-300"
                  >
                    Add to Universe
                  </MagneticButton>
                </div>
              </motion.div>
            ))}
          </div>
        </section>
      </div>
    </PageTransition>
  );
}
