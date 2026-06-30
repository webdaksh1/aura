"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useApp } from "@/context/AppContext";
import { PRODUCTS } from "@/lib/products";
import { PageTransition } from "@/components/transitions/PageTransition";
import { MagneticButton } from "@/components/ui/MagneticButton";

export default function ApparelPage() {
  const { setDepartment, addToCart } = useApp();
  const [selectedGender, setSelectedGender] = useState<"all" | "men" | "women" | "kids">("all");

  useEffect(() => {
    setDepartment("apparel");
  }, [setDepartment]);

  const apparelProducts = PRODUCTS.filter(p => p.department === "apparel");

  const filteredProducts = apparelProducts.filter((product) => {
    if (selectedGender === "all") return true;

    if (selectedGender === "kids") {
      return product.category === "Enfant";
    }

    // Exclude kids clothes from adult selections
    if (product.category === "Enfant") return false;
    
    const isWomensOnlyCategory = ["Dresses", "Skirts"].includes(product.category);
    const isWomensKeyword = product.name.toLowerCase().includes("dress") || 
                            product.name.toLowerCase().includes("skirt") || 
                            product.name.toLowerCase().includes("velvet") ||
                            product.name.toLowerCase().includes("silk") ||
                            product.name.toLowerCase().includes("bouclé");

    const isMensKeyword = product.name.toLowerCase().includes("men") ||
                          product.name.toLowerCase().includes("homme") ||
                          product.name.toLowerCase().includes("utility") ||
                          product.name.toLowerCase().includes("hoodie");

    if (selectedGender === "women") {
      return isWomensOnlyCategory || isWomensKeyword || !isMensKeyword;
    }
    
    if (selectedGender === "men") {
      return (!isWomensOnlyCategory && !isWomensKeyword) || isMensKeyword;
    }

    return true;
  });

  return (
    <PageTransition>
      <div className="dept-apparel min-h-screen bg-background">
        {/* Banner Section */}
        <section className="relative h-[45vh] flex flex-col justify-end p-8 md:p-16 border-b border-border/20 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent z-10" />
          <div className="absolute inset-0 opacity-40 bg-[url('https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=1200&auto=format&fit=crop')] bg-cover bg-center" />
          
          <div className="relative z-20 max-w-4xl">
            <span className="text-xs uppercase tracking-[0.4em] text-muted font-sans block mb-2">
              Autumn / Winter Collection
            </span>
            <h1 className="text-4xl md:text-6xl font-light uppercase tracking-wider text-foreground">
              For All
            </h1>
            <p className="mt-4 text-sm text-muted font-sans max-w-xl font-light leading-relaxed">
              Meticulous tailoring crafted from the finest natural fibers. Discover structured overcoats and bias-cut silk dresses engineered for elegant silhouettes.
            </p>
          </div>
        </section>

        {/* Content Section */}
        <section className="max-w-7xl mx-auto px-6 py-12">
          {/* Gender Filter Tabs */}
          <div className="flex items-center space-x-8 border-b border-border/40 pb-6 mb-12">
            <button
              onClick={() => setSelectedGender("all")}
              className={`text-xs uppercase tracking-[0.2em] transition-all hover:opacity-100 ${
                selectedGender === "all" ? "font-bold opacity-100 border-b border-foreground pb-2 -mb-[26px]" : "opacity-60"
              }`}
            >
              All Couture
            </button>
            <button
              onClick={() => setSelectedGender("men")}
              className={`text-xs uppercase tracking-[0.2em] transition-all hover:opacity-100 ${
                selectedGender === "men" ? "font-bold opacity-100 border-b border-foreground pb-2 -mb-[26px]" : "opacity-60"
              }`}
            >
              Homme
            </button>
            <button
              onClick={() => setSelectedGender("women")}
              className={`text-xs uppercase tracking-[0.2em] transition-all hover:opacity-100 ${
                selectedGender === "women" ? "font-bold opacity-100 border-b border-foreground pb-2 -mb-[26px]" : "opacity-60"
              }`}
            >
              Femme
            </button>
            <button
              onClick={() => setSelectedGender("kids")}
              className={`text-xs uppercase tracking-[0.2em] transition-all hover:opacity-100 ${
                selectedGender === "kids" ? "font-bold opacity-100 border-b border-foreground pb-2 -mb-[26px]" : "opacity-60"
              }`}
            >
              Enfant
            </button>
          </div>

          {/* Product Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16">
            {filteredProducts.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.15, duration: 0.8 }}
                className="group flex flex-col space-y-6"
              >
                {/* Large Portrait Image Frame */}
                <div className="relative aspect-[3/4] bg-card overflow-hidden border border-border/40 rounded">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-[1200ms] group-hover:scale-102"
                  />
                  <div className="absolute top-4 right-4 bg-background/80 backdrop-blur-sm border border-border px-3 py-1 text-[10px] uppercase tracking-widest font-semibold font-sans">
                    ${product.price}
                  </div>
                </div>

                {/* Details */}
                <div className="flex flex-col space-y-2">
                  <span className="text-[10px] uppercase tracking-widest text-muted font-sans">
                    {product.category}
                  </span>
                  <h3 className="text-2xl font-serif font-light text-foreground group-hover:opacity-80 transition-opacity">
                    {product.name}
                  </h3>
                  <p className="text-xs text-muted leading-relaxed font-sans font-light">
                    {product.description}
                  </p>
                  
                  {/* Features list */}
                  {product.features && (
                    <ul className="text-[10px] text-muted/80 font-sans tracking-wide pt-2 space-y-1">
                      {product.features.map((feature, i) => (
                        <li key={i} className="flex items-center space-x-2">
                          <span className="w-1 h-[1px] bg-muted/60" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  <div className="pt-4">
                    <MagneticButton
                      onClick={() => addToCart({
                        id: product.id,
                        name: product.name,
                        price: product.price,
                        image: product.image,
                        department: "apparel",
                        quantity: 1
                      })}
                      className="border border-foreground bg-foreground text-background text-[10px] uppercase font-bold py-3 px-6 tracking-widest hover:bg-background hover:text-foreground transition-all duration-300"
                    >
                      Acquire Piece
                    </MagneticButton>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>
      </div>
    </PageTransition>
  );
}
