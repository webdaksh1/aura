"use client";

import React, { useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { useApp, Department } from "@/context/AppContext";
import { PageTransition } from "@/components/transitions/PageTransition";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { ScrambleText } from "@/components/ui/ScrambleText";

export default function HomePage() {
  const router = useRouter();
  const { setDepartment, triggerLoader } = useApp();

  // Reset department to home on load
  useEffect(() => {
    setDepartment("home");
  }, [setDepartment]);

  const departments: { id: Department; title: string; subtitle: string; description: string; path: string; image: string }[] = [
    {
      id: "apparel",
      title: "Apparel Collection",
      subtitle: "Editorial Couture",
      description: "Structured lines meet Mongolian cashmere and pure bias-cut silks.",
      path: "/apparel",
      image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=800&auto=format&fit=crop"
    },
    {
      id: "kids",
      title: "Kids' Universe",
      subtitle: "Origami & Timber",
      description: "Artisan wooden blocks and hand-folded premium paper stationery.",
      path: "/kids",
      image: "https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?q=80&w=800&auto=format&fit=crop"
    },
    {
      id: "tech",
      title: "Premium Tech",
      subtitle: "Industrial iOS",
      description: "Machined aerospace aluminum docks and carbon fiber MagSafe hubs.",
      path: "/tech",
      image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?q=80&w=800&auto=format&fit=crop"
    },
    {
      id: "vip",
      title: "VIP Footwear",
      subtitle: "Bespoke Footwear",
      description: "Thirty-two custom silhouettes, patent stilettos, and hand-patinated loafers.",
      path: "/vip",
      image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?q=80&w=800&auto=format&fit=crop"
    }
  ];

  const handleNavigation = (dept: Department, path: string) => {
    triggerLoader(dept, () => {
      router.push(path);
    });
  };

  // Letter animations for AURA title
  const letterContainerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.15,
      }
    }
  };

  const letterVariants = {
    hidden: { opacity: 0, y: 50, scale: 0.9 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 1.2,
        ease: [0.16, 1, 0.3, 1] as const,
      }
    }
  };

  return (
    <PageTransition>
      {/* Hero Section */}
      <section className="relative h-[70vh] flex flex-col justify-center items-center text-center px-6 overflow-hidden border-b border-border/20">
        <div className="absolute inset-0 bg-radial from-foreground/5 to-transparent pointer-events-none" />
        
        <motion.p
          initial={{ opacity: 0, letterSpacing: "0.2em" }}
          animate={{ opacity: 0.6, letterSpacing: "0.5em" }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="text-xs uppercase text-muted mb-4 font-sans tracking-[0.5em]"
        >
          Curating the Sublime
        </motion.p>

        {/* Unique Framer Motion Title Stagger */}
        <motion.h1
          variants={letterContainerVariants}
          initial="hidden"
          animate="visible"
          className="text-5xl md:text-8xl font-serif tracking-[0.2em] font-light uppercase text-foreground leading-tight flex justify-center pl-[0.2em]"
        >
          {["A", "U", "R", "A"].map((char, index) => (
            <motion.span key={index} variants={letterVariants} className="inline-block">
              {char}
            </motion.span>
          ))}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.8 }}
          transition={{ delay: 0.8, duration: 1 }}
          className="mt-6 text-sm max-w-lg text-muted font-sans font-light leading-relaxed tracking-wider"
        >
          A next-generation digital ecosystem showcasing premium couture, artisan wooden toys, micro-machined tech ecosystems, and bespoke footwear.
        </motion.p>
      </section>

      {/* Grid Selection */}
      <section className="max-w-7xl mx-auto px-6 py-16 w-full flex-1">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {departments.map((dept, index) => (
            <motion.div
              key={dept.id}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + index * 0.15, duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="group cursor-pointer flex flex-col bg-card border border-border/60 hover:border-amber-600/50 overflow-hidden transition-all duration-500 rounded"
              onClick={() => handleNavigation(dept.id, dept.path)}
            >
              {/* Image Container */}
              <div className="relative h-72 overflow-hidden bg-foreground/5">
                <img
                  src={dept.image}
                  alt={dept.title}
                  className="w-full h-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                  <span className="text-white text-xs uppercase tracking-[0.3em] font-semibold border-b border-white pb-1">
                    Explore Space
                  </span>
                </div>
              </div>

              {/* Info Container */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <span className="text-[10px] uppercase tracking-[0.3em] text-muted font-sans">
                    {dept.subtitle}
                  </span>
                  <h3 className="text-xl font-serif tracking-wide uppercase mt-1 text-foreground">
                    {dept.title}
                  </h3>
                  <p className="mt-3 text-xs text-muted leading-relaxed font-light font-sans">
                    {dept.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-border/40">
                  <MagneticButton
                    onClick={(e) => {
                      e.stopPropagation();
                      handleNavigation(dept.id, dept.path);
                    }}
                    className="w-full border border-border hover:border-foreground bg-transparent text-foreground text-[10px] uppercase font-bold py-3 tracking-widest transition-all duration-300"
                  >
                    Enter Department
                  </MagneticButton>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Editorial Quote */}
      <section className="bg-card border-t border-border/20 py-24 text-center px-6">
        <div className="max-w-2xl mx-auto">
          <p className="font-serif italic text-xl md:text-2xl text-muted leading-relaxed">
            &ldquo;True luxury is not defined by excess, but by the perfect convergence of aesthetic clarity, meticulous craftsmanship, and absolute purpose.&rdquo;
          </p>
          <div className="w-12 h-[1px] bg-foreground/40 mx-auto mt-8" />
          <p className="font-sans text-[10px] uppercase tracking-[0.4em] text-muted mt-4">
            Aura Philosophy
          </p>
        </div>
      </section>
    </PageTransition>
  );
}
