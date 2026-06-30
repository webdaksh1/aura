"use client";

import React, { useEffect } from "react";
import { motion } from "framer-motion";
import { useApp } from "@/context/AppContext";
import { PRODUCTS } from "@/lib/products";
import { PageTransition } from "@/components/transitions/PageTransition";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { ScrambleText } from "@/components/ui/ScrambleText";

export default function TechPage() {
  const { setDepartment, addToCart } = useApp();

  useEffect(() => {
    setDepartment("tech");
  }, [setDepartment]);

  const techProducts = PRODUCTS.filter((p) => p.department === "tech");

  return (
    <PageTransition>
      <div className="dept-tech min-h-screen bg-black text-white selection:bg-white selection:text-black">
        {/* Banner Section */}
        <section className="relative h-[45vh] flex flex-col justify-end p-8 md:p-16 border-b border-zinc-800 overflow-hidden bg-zinc-950">
          {/* Cyber grid overlay */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_24px] pointer-events-none" />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent z-10" />
          <div className="absolute inset-0 opacity-20 bg-[url('https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?q=80&w=1200&auto=format&fit=crop')] bg-cover bg-center" />

          <div className="relative z-20 max-w-4xl font-mono">
            <span className="text-[9px] uppercase tracking-[0.4em] text-zinc-500 block mb-2">
              [SYSTEM_CORE_INITIATED]
            </span>
            <h1 className="text-3xl md:text-5xl font-bold uppercase tracking-tight text-white">
              Industrial Tech
            </h1>
            <p className="mt-4 text-xs text-zinc-400 max-w-xl font-light leading-relaxed">
              CNC-milled billet aluminum vertical stands and high-speed carbon fiber MagSafe hubs. Designed for ultimate structural integrity and visual cohesion within the iOS workspace ecosystem.
            </p>
          </div>
        </section>

        {/* Content Section */}
        <section className="max-w-7xl mx-auto px-6 py-12 font-mono">
          {/* Header Specs */}
          <div className="flex justify-between items-center mb-12 border-b border-zinc-800 pb-4 text-[10px] text-zinc-500">
            <span>[CATALOG_DEVICES: 003]</span>
            <span>SPEC: ANODIZED_ALUM // CARBON_WEAVE</span>
          </div>

          {/* Product Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {techProducts.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.15, duration: 0.6 }}
                className="group flex flex-col justify-between bg-zinc-950 border border-zinc-800 hover:border-zinc-500 p-6 transition-all duration-300"
              >
                <div>
                  {/* Image Grid Frame */}
                  <div className="relative aspect-video bg-zinc-900 overflow-hidden mb-6 border border-zinc-800">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover grayscale opacity-80 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700"
                    />
                    <div className="absolute top-2 right-2 bg-black border border-zinc-800 px-2 py-0.5 text-[9px] font-semibold text-zinc-400">
                      ${product.price}
                    </div>
                  </div>

                  <span className="text-[9px] uppercase tracking-widest text-zinc-500">
                    // {product.category}
                  </span>
                  <h3 className="text-base font-bold text-white mt-1 uppercase tracking-wider">
                    {product.name}
                  </h3>
                  <p className="text-xs text-zinc-400 leading-relaxed mt-3 font-light font-sans">
                    {product.description}
                  </p>

                  {/* Technical Specs Checklist */}
                  {product.features && (
                    <div className="mt-5 space-y-1.5 text-[9px] text-zinc-500">
                      {product.features.map((feature, i) => (
                        <div key={i} className="flex items-center space-x-2">
                          <span className="text-zinc-600">&gt;</span>
                          <span>{feature}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="mt-8 pt-4 border-t border-zinc-800">
                  <MagneticButton
                    onClick={() => addToCart({
                      id: product.id,
                      name: product.name,
                      price: product.price,
                      image: product.image,
                      department: "tech",
                      quantity: 1
                    })}
                    className="w-full bg-white text-black py-3 text-[9px] uppercase font-bold tracking-widest hover:bg-zinc-200 transition-colors"
                  >
                    <ScrambleText text="INITIALIZE_ACQUISITION" triggerOnHover={true} />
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
