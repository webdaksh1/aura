"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useApp } from "@/context/AppContext";
import { PRODUCTS, Product } from "@/lib/products";
import { PageTransition } from "@/components/transitions/PageTransition";
import { ThreeDProductCard } from "@/components/ui/ThreeDProductCard";
import { Wind, Sliders, ShoppingBag, Sparkles, RefreshCw } from "lucide-react";

// ==========================================
// Isolated Garment SVG Vector Silhouettes
// ==========================================
interface GarmentSVGProps {
  gender: "women" | "men" | "kid";
  color: "gold" | "onyx" | "crimson" | "emerald" | "violet";
}

function GarmentSVG({ gender, color }: GarmentSVGProps) {
  const colorHex =
    color === "gold"
      ? "#d4af37"
      : color === "onyx"
      ? "#27272a"
      : color === "crimson"
      ? "#991b1b"
      : color === "emerald"
      ? "#047857"
      : "#6d28d9";

  if (gender === "women") {
    return (
      <svg
        className="w-full h-full drop-shadow-[0_20px_35px_rgba(0,0,0,0.9)]"
        viewBox="0 0 300 400"
        style={{ filter: "url(#wind-ripple-filter)" }}
      >
        <defs>
          <linearGradient id="gown-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={colorHex} stopOpacity="1" />
            <stop offset="50%" stopColor={colorHex} stopOpacity="0.85" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0.95" />
          </linearGradient>
          <linearGradient id="gown-highlight" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.4" />
            <stop offset="100%" stopColor={colorHex} stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Hanger suspension */}
        <path d="M 120 40 Q 150 15 180 40 L 150 60 Z" fill="none" stroke="#f59e0b" strokeWidth="2" strokeLinecap="round" />
        <path d="M 150 40 L 150 80" fill="none" stroke="#f59e0b" strokeWidth="2" />

        {/* Dress Straps */}
        <path d="M 115 80 L 125 110" fill="none" stroke={colorHex} strokeWidth="3.5" strokeLinecap="round" />
        <path d="M 185 80 L 175 110" fill="none" stroke={colorHex} strokeWidth="3.5" strokeLinecap="round" />

        {/* Bodice */}
        <path
          d="M 110 110 C 120 100, 180 100, 190 110 C 200 130, 175 180, 170 210 C 160 220, 140 220, 130 210 C 125 180, 100 130, 110 110 Z"
          fill="url(#gown-grad)"
          stroke={colorHex}
          strokeWidth="1.5"
        />

        {/* Skirt */}
        <path
          d="M 130 210 C 120 230, 90 320, 60 380 C 110 395, 190 395, 240 380 C 210 320, 180 230, 170 210 Z"
          fill="url(#gown-grad)"
          stroke={colorHex}
          strokeWidth="1"
        />

        {/* Highlights/Drapes */}
        <path d="M 122 112 C 135 125, 165 125, 178 112" fill="none" stroke="url(#gown-highlight)" strokeWidth="1.5" />
        <path d="M 135 210 C 130 270, 110 350, 95 380" fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="1.5" />
        <path d="M 150 212 C 150 270, 150 350, 150 385" fill="none" stroke="rgba(0,0,0,0.4)" strokeWidth="2" />
        <path d="M 165 210 C 170 270, 190 350, 205 380" fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="1.5" />
      </svg>
    );
  }

  if (gender === "men") {
    return (
      <svg
        className="w-full h-full drop-shadow-[0_20px_35px_rgba(0,0,0,0.9)]"
        viewBox="0 0 300 400"
        style={{ filter: "url(#wind-ripple-filter)" }}
      >
        <defs>
          <linearGradient id="coat-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={colorHex} stopOpacity="1" />
            <stop offset="60%" stopColor={colorHex} stopOpacity="0.8" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0.95" />
          </linearGradient>
          <linearGradient id="coat-highlight" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="rgba(255,255,255,0.15)" />
            <stop offset="100%" stopColor="rgba(255,255,255,0)" />
          </linearGradient>
        </defs>

        {/* Hanger suspension */}
        <path d="M 120 40 Q 150 15 180 40 L 150 60 Z" fill="none" stroke="#f59e0b" strokeWidth="2" strokeLinecap="round" />
        <path d="M 150 40 L 150 75" fill="none" stroke="#f59e0b" strokeWidth="2" />

        {/* Overcoat Body */}
        <path
          d="M 90 100 C 110 80, 190 80, 210 100 L 225 360 C 225 360, 150 375, 75 360 Z"
          fill="url(#coat-grad)"
          stroke={colorHex}
          strokeWidth="1.5"
        />

        {/* Left Sleeve */}
        <path
          d="M 90 100 L 65 260 C 65 260, 75 270, 85 260 L 98 150 Z"
          fill="url(#coat-grad)"
          stroke={colorHex}
          strokeWidth="1"
        />

        {/* Right Sleeve */}
        <path
          d="M 210 100 L 235 260 C 235 260, 225 270, 215 260 L 202 150 Z"
          fill="url(#coat-grad)"
          stroke={colorHex}
          strokeWidth="1"
        />

        {/* Lapels */}
        <path
          d="M 120 80 L 150 130 L 125 180 L 105 130 L 120 80 Z"
          fill="rgba(0,0,0,0.3)"
          stroke={colorHex}
          strokeWidth="1"
        />
        <path
          d="M 180 80 L 150 130 L 175 180 L 195 130 L 180 80 Z"
          fill="rgba(0,0,0,0.35)"
          stroke={colorHex}
          strokeWidth="1"
        />

        {/* Crease lines */}
        <path d="M 120 80 L 150 130 L 150 365" fill="none" stroke="rgba(0,0,0,0.5)" strokeWidth="2" />

        {/* Gold buttons */}
        <circle cx="132" cy="180" r="4.5" fill="#f59e0b" stroke="rgba(0,0,0,0.5)" strokeWidth="1" />
        <circle cx="168" cy="180" r="4.5" fill="#f59e0b" stroke="rgba(0,0,0,0.5)" strokeWidth="1" />
        <circle cx="132" cy="220" r="4.5" fill="#f59e0b" stroke="rgba(0,0,0,0.5)" strokeWidth="1" />
        <circle cx="168" cy="220" r="4.5" fill="#f59e0b" stroke="rgba(0,0,0,0.5)" strokeWidth="1" />
        <circle cx="132" cy="260" r="4.5" fill="#f59e0b" stroke="rgba(0,0,0,0.5)" strokeWidth="1" />
        <circle cx="168" cy="260" r="4.5" fill="#f59e0b" stroke="rgba(0,0,0,0.5)" strokeWidth="1" />
      </svg>
    );
  }

  // Kid's Coat
  return (
    <svg
      className="w-full h-full drop-shadow-[0_20px_35px_rgba(0,0,0,0.9)]"
      viewBox="0 0 300 400"
      style={{ filter: "url(#wind-ripple-filter)" }}
    >
      <defs>
        <linearGradient id="kid-grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={colorHex} stopOpacity="1" />
          <stop offset="60%" stopColor={colorHex} stopOpacity="0.85" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0.9" />
        </linearGradient>
      </defs>

      {/* Hanger suspension */}
      <path d="M 120 50 Q 150 25 180 50 L 150 70 Z" fill="none" stroke="#f59e0b" strokeWidth="2" strokeLinecap="round" />
      <path d="M 150 50 L 150 85" fill="none" stroke="#f59e0b" strokeWidth="2" />

      {/* Coat Body */}
      <path
        d="M 100 110 C 115 95, 185 95, 200 110 L 215 310 C 215 310, 150 325, 85 310 Z"
        fill="url(#kid-grad)"
        stroke={colorHex}
        strokeWidth="1.5"
      />

      {/* Sleeves */}
      <path
        d="M 100 110 L 80 230 C 80 230, 88 238, 96 230 L 110 145 Z"
        fill="url(#kid-grad)"
        stroke={colorHex}
        strokeWidth="1"
      />
      <path
        d="M 200 110 L 220 230 C 220 230, 212 238, 204 230 L 190 145 Z"
        fill="url(#kid-grad)"
        stroke={colorHex}
        strokeWidth="1"
      />

      {/* Peter Pan Collar */}
      <path
        d="M 120 100 C 110 110, 115 130, 148 125 C 148 125, 149 105, 120 100 Z"
        fill="rgba(255,255,255,0.15)"
        stroke={colorHex}
        strokeWidth="1"
      />
      <path
        d="M 180 100 C 190 110, 185 130, 152 125 C 152 125, 151 105, 180 100 Z"
        fill="rgba(255,255,255,0.15)"
        stroke={colorHex}
        strokeWidth="1"
      />

      {/* Buttons */}
      <circle cx="132" cy="165" r="6" fill="#f59e0b" stroke="rgba(0,0,0,0.5)" strokeWidth="1" />
      <circle cx="168" cy="165" r="6" fill="#f59e0b" stroke="rgba(0,0,0,0.5)" strokeWidth="1" />
      <circle cx="132" cy="215" r="6" fill="#f59e0b" stroke="rgba(0,0,0,0.5)" strokeWidth="1" />
      <circle cx="168" cy="215" r="6" fill="#f59e0b" stroke="rgba(0,0,0,0.5)" strokeWidth="1" />
    </svg>
  );
}

export default function ReservePage() {
  const { setDepartment, addToCart } = useApp();

  // Filter state for Reserve clothes
  const [activeCategory, setActiveCategory] = useState<"all" | "Femme Couture" | "Homme Couture" | "Enfant Couture">("all");

  // Wind-tunnel active state values
  const [chamberGender, setChamberGender] = useState<"women" | "men" | "kid">("women");
  const [chamberColor, setChamberColor] = useState<"gold" | "onyx" | "crimson" | "emerald" | "violet">("gold");
  const [windSpeed, setWindSpeed] = useState<"calm" | "gale" | "tempest">("gale");
  const [range, setRange] = useState(60.0);

  // Focus range decrement logic for camera simulator
  useEffect(() => {
    const timer = setInterval(() => {
      setRange((prev) => {
        if (prev <= 1.5) return 60.0;
        return +(prev - 1.2).toFixed(1);
      });
    }, 100);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    setDepartment("reserve");
  }, [setDepartment]);

  const reserveProducts = PRODUCTS.filter((p) => p.department === "reserve");

  // Selected garment for active virtual runway simulation
  const [runwayProduct, setRunwayProduct] = useState<Product>(reserveProducts[0]);

  // Filtering clothes
  const filteredProducts = reserveProducts.filter((product) => {
    if (activeCategory === "all") return true;
    return product.category === activeCategory;
  });

  // Showroom Products metadata mapping
  const chamberProducts = {
    women: {
      id: "reserve-1",
      name: "Diamond-Embroidered Velvet Gown",
      price: 28500,
      description: "High-neck fluid silk velvet evening dress hand-embroidered with ethical solitaire diamond lines.",
      image: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?q=80&w=600&auto=format&fit=crop",
      category: "Femme Couture",
      features: ["Mulberry silk velvet", "Ethically sourced diamonds", "100-hour master tailoring"],
    },
    men: {
      id: "reserve-3",
      name: "Bespoke Vicuña Wool Overcoat",
      price: 24500,
      description: "A double-breasted overcoat tailored from pure Peruvian Vicuña wool, the rarest fiber in the world.",
      image: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=600&auto=format&fit=crop",
      category: "Homme Couture",
      features: ["100% Pure Peruvian Vicuña", "Horn double-breasted buttons", "Unstructured master shoulder cut"],
    },
    kid: {
      id: "reserve-k1",
      name: "Enfant Gold-Embroidered Velvet Coat",
      price: 8500,
      description: "Luxury kids' coat tailored in heavy black silk velvet, featuring hand-embroidered 24k gold leaf pocket trims.",
      image: "https://images.unsplash.com/photo-1519457431-44ccd64a579b?q=80&w=600&auto=format&fit=crop",
      category: "Enfant Couture",
      features: ["Plush silk velvet", "24k gold leaf hand-embroidery", "Quilted satin lining cap"],
    },
  };

  const activeChamberProduct = chamberProducts[chamberGender];

  const colorOptions = [
    { id: "gold", name: "Dorado Gold", hex: "#d4af37", bg: "bg-[#d4af37]" },
    { id: "onyx", name: "Obsidian Onyx", hex: "#1c1c1c", bg: "bg-[#1c1c1c] border-zinc-700" },
    { id: "crimson", name: "Imperial Crimson", hex: "#991b1b", bg: "bg-[#991b1b]" },
    { id: "emerald", name: "Emerald Velvet", hex: "#047857", bg: "bg-[#047857]" },
    { id: "violet", name: "Royal Violet", hex: "#6d28d9", bg: "bg-[#6d28d9]" },
  ] as const;

  // Custom filters matching the selected color tints for model walking video
  const getModelFilter = (color: string) => {
    switch (color) {
      case "onyx":
        return "grayscale(1) brightness(0.65) contrast(1.15)";
      case "gold":
        return "sepia(0.8) saturate(1.7) hue-rotate(15deg) brightness(0.8) contrast(1.1)";
      case "crimson":
        return "sepia(0.5) saturate(2.4) hue-rotate(320deg) brightness(0.65) contrast(1.15)";
      case "emerald":
        return "sepia(0.6) saturate(2.0) hue-rotate(80deg) brightness(0.6) contrast(1.15)";
      case "violet":
        return "sepia(0.65) saturate(2.2) hue-rotate(220deg) brightness(0.65) contrast(1.15)";
      default:
        return "none";
    }
  };

  const handleChamberPurchase = () => {
    const chosenColorObj = colorOptions.find((c) => c.id === chamberColor);
    const customizedName = `${activeChamberProduct.name} [${chosenColorObj?.name}]`;
    addToCart({
      id: `${activeChamberProduct.id}-${chamberColor}`,
      name: customizedName,
      price: activeChamberProduct.price,
      image: activeChamberProduct.image,
      department: "reserve",
      quantity: 1,
    });
  };

  return (
    <PageTransition>
      <div className="dept-apparel min-h-screen bg-black text-white pb-20 selection:bg-yellow-500 selection:text-black">
        {/* Banner Section */}
        <section className="relative h-[45vh] flex flex-col justify-end p-8 md:p-16 border-b border-double border-yellow-500/20 overflow-hidden bg-gradient-to-b from-yellow-500/5 to-transparent">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:20px_30px] pointer-events-none" />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent z-10" />
          <div className="absolute inset-0 opacity-15 bg-[url('https://images.unsplash.com/photo-1566174053879-31528523f8ae?q=80&w=1200&auto=format&fit=crop')] bg-cover bg-center" />

          <div className="relative z-20 max-w-4xl font-serif">
            <span className="text-[10px] uppercase tracking-[0.4em] text-yellow-500 block mb-3 font-semibold">
              // Haute Couture Reserve Space
            </span>
            <h1 className="text-4xl md:text-6xl font-light uppercase tracking-[0.2em] text-white">
              Haute <span className="text-yellow-500 font-normal italic font-serif">Couture</span>
            </h1>
            <p className="mt-4 text-xs text-zinc-400 max-w-xl font-light leading-relaxed font-sans">
              Ultra-luxury reserve garments. Exclusive designs woven with 24k gold threads, platinum fibers, and solitaire diamonds. Wind-waved fabric simulation with an interactive virtual runway.
            </p>
          </div>
        </section>

        {/* Content Section */}
        <section className="max-w-7xl mx-auto px-6 py-12">
          {/* Virtual Runway Walk System (Far to Close) */}
          <div className="relative w-full h-[65vh] bg-zinc-950/80 border border-yellow-500/25 flex flex-col items-center justify-center overflow-hidden mb-16 rounded shadow-2xl">
            {/* Cyber Runway Guides */}
            <div className="absolute inset-x-0 bottom-0 h-[2px] bg-gradient-to-r from-transparent via-yellow-500/50 to-transparent" />
            <div className="absolute inset-y-0 left-1/3 w-[1px] bg-gradient-to-b from-transparent via-yellow-500/10 to-transparent" />
            <div className="absolute inset-y-0 right-1/3 w-[1px] bg-gradient-to-b from-transparent via-yellow-500/10 to-transparent" />
            <div className="absolute inset-0 bg-radial-gradient from-yellow-500/5 to-transparent pointer-events-none" />

            {/* Walking Model Walk cycle loop */}
            <AnimatePresence mode="wait">
              <motion.div
                key={runwayProduct.id}
                initial={{ scale: 0.05, y: 150, z: -200, filter: "blur(18px)", opacity: 0 }}
                animate={{
                  scale: [0.05, 0.35, 0.7, 1.05, 1],
                  y: [150, 80, 20, -10, 0],
                  x: [0, -25, 25, -15, 0], // Walking hip sway simulation!
                  filter: ["blur(18px)", "blur(10px)", "blur(3px)", "blur(0px)", "blur(0px)"],
                  opacity: [0, 0.4, 0.8, 1, 1],
                }}
                exit={{ opacity: 0, scale: 1.1, filter: "blur(8px)" }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="relative w-64 h-[45vh] flex flex-col items-center justify-center"
                style={{ transformStyle: "preserve-3d" }}
              >
                {/* Waving Fabric Wind Filter Image */}
                <img
                  src={runwayProduct.image}
                  alt={runwayProduct.name}
                  className="w-full h-full object-cover rounded border border-yellow-500/30 shadow-2xl animate-wind-wave"
                />

                <div className="absolute bottom-4 bg-black/85 backdrop-blur-md px-4 py-1 border border-yellow-500/30 text-[10px] tracking-widest font-mono text-yellow-500 uppercase rounded-sm">
                  {runwayProduct.name} - ${runwayProduct.price.toLocaleString()}
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Controls Info overlays */}
            <div className="absolute top-6 left-6 text-[9px] font-mono text-zinc-500 tracking-widest uppercase">
              [RUNWAY_WALK_SYSTEM_INITIALIZED: FAR_TO_CLOSE]
            </div>
            <div className="absolute top-6 right-6 text-[9px] font-mono text-yellow-500/70 tracking-widest uppercase">
              Active: {runwayProduct.category}
            </div>
            <div className="absolute bottom-6 left-6 text-[9px] font-mono text-zinc-500 tracking-widest uppercase">
              Loop: Wind Waving Active
            </div>
          </div>

          {/* Couture Category Filters */}
          <div className="flex flex-wrap gap-4 items-center justify-start border-b border-zinc-800 pb-8 mb-12 font-mono">
            <button
              onClick={() => setActiveCategory("all")}
              className={`px-4 py-2 text-[10px] uppercase tracking-widest border transition-all duration-300 ${
                activeCategory === "all"
                  ? "bg-yellow-500 border-yellow-500 text-black"
                  : "bg-transparent border-zinc-800 text-zinc-400 hover:border-yellow-500"
              }`}
            >
              All Couture
            </button>
            <button
              onClick={() => setActiveCategory("Femme Couture")}
              className={`px-4 py-2 text-[10px] uppercase tracking-widest border transition-all duration-300 ${
                activeCategory === "Femme Couture"
                  ? "bg-yellow-500 border-yellow-500 text-black"
                  : "bg-transparent border-zinc-800 text-zinc-400 hover:border-yellow-500"
              }`}
            >
              Femme Couture
            </button>
            <button
              onClick={() => setActiveCategory("Homme Couture")}
              className={`px-4 py-2 text-[10px] uppercase tracking-widest border transition-all duration-300 ${
                activeCategory === "Homme Couture"
                  ? "bg-yellow-500 border-yellow-500 text-black"
                  : "bg-transparent border-zinc-800 text-zinc-400 hover:border-yellow-500"
              }`}
            >
              Homme Couture
            </button>
            <button
              onClick={() => setActiveCategory("Enfant Couture")}
              className={`px-4 py-2 text-[10px] uppercase tracking-widest border transition-all duration-300 ${
                activeCategory === "Enfant Couture"
                  ? "bg-yellow-500 border-yellow-500 text-black"
                  : "bg-transparent border-zinc-800 text-zinc-400 hover:border-yellow-500"
              }`}
            >
              Enfant Couture
            </button>
          </div>

          {/* Dynamic Grid Layout */}
          <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
            <AnimatePresence mode="popLayout">
              {filteredProducts.map((product) => (
                <div key={product.id} onClick={() => setRunwayProduct(product)} className="cursor-pointer">
                  <ThreeDProductCard
                    product={product}
                    onAddToCart={addToCart}
                    ctaText="Acquire Asset"
                    isHighEnd={true}
                  />
                </div>
              ))}
            </AnimatePresence>
          </motion.div>

          {/* Golden double-ruled divider */}
          <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-yellow-500/30 to-transparent my-20" />

          {/* ====================================================
              NEW LAST SECTION: WIND CHAMBER & VIRTUAL TELEMETRY
              ==================================================== */}
          <section className="border border-yellow-500/20 bg-zinc-950/80 rounded-lg p-6 md:p-10 relative overflow-hidden">
            {/* Ambient Background Grid */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808005_1px,transparent_1px),linear-gradient(to_bottom,#80808005_1px,transparent_1px)] bg-[size:15px_15px] pointer-events-none" />
            <div className="absolute -top-40 -left-40 w-96 h-96 bg-yellow-500/5 rounded-full blur-[100px] pointer-events-none" />
            <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-yellow-500/5 rounded-full blur-[100px] pointer-events-none" />

            {/* SVG Turbulence Wave Filter Definition */}
            <svg className="absolute w-0 h-0" aria-hidden="true">
              <defs>
                <filter id="wind-ripple-filter" x="-20%" y="-20%" width="140%" height="140%">
                  <feTurbulence
                    type="fractalNoise"
                    baseFrequency={windSpeed === "calm" ? "0.01 0.04" : windSpeed === "gale" ? "0.018 0.08" : "0.035 0.14"}
                    numOctaves="3"
                    result="noise"
                  >
                    <animate
                      attributeName="seed"
                      from="1"
                      to="100"
                      dur={windSpeed === "calm" ? "14s" : windSpeed === "gale" ? "7s" : "3.5s"}
                      repeatCount="indefinite"
                    />
                  </feTurbulence>
                  <feDisplacementMap
                    in="SourceGraphic"
                    in2="noise"
                    scale={windSpeed === "calm" ? "14" : windSpeed === "gale" ? "28" : "48"}
                    xChannelSelector="R"
                    yChannelSelector="G"
                  />
                </filter>
              </defs>
            </svg>

            {/* Section Header */}
            <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between border-b border-zinc-800 pb-6 mb-8 font-mono">
              <div>
                <span className="text-[10px] uppercase tracking-[0.35em] text-yellow-500 font-bold block mb-2">
                  // AERODYNAMIC FABRIC SIMULATOR
                </span>
                <h2 className="text-2xl md:text-3xl font-light font-serif uppercase tracking-widest text-white">
                  Wind Chamber <span className="text-yellow-500 font-normal italic font-serif">&amp; Runway Telemetry</span>
                </h2>
              </div>

              {/* Gender selector tabs */}
              <div className="flex gap-2 mt-4 md:mt-0">
                <button
                  onClick={() => setChamberGender("women")}
                  className={`px-3 py-1.5 text-[9px] uppercase tracking-widest border transition-all ${
                    chamberGender === "women"
                      ? "bg-yellow-500 border-yellow-500 text-black font-semibold"
                      : "bg-transparent border-zinc-800 text-zinc-400 hover:border-yellow-500"
                  }`}
                >
                  Women
                </button>
                <button
                  onClick={() => setChamberGender("men")}
                  className={`px-3 py-1.5 text-[9px] uppercase tracking-widest border transition-all ${
                    chamberGender === "men"
                      ? "bg-yellow-500 border-yellow-500 text-black font-semibold"
                      : "bg-transparent border-zinc-800 text-zinc-400 hover:border-yellow-500"
                  }`}
                >
                  Men
                </button>
                <button
                  onClick={() => setChamberGender("kid")}
                  className={`px-3 py-1.5 text-[9px] uppercase tracking-widest border transition-all ${
                    chamberGender === "kid"
                      ? "bg-yellow-500 border-yellow-500 text-black font-semibold"
                      : "bg-transparent border-zinc-800 text-zinc-400 hover:border-yellow-500"
                  }`}
                >
                  Kid
                </button>
              </div>
            </div>

            {/* Split Screen Simulator Panel */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch relative z-10">
              {/* LEFT: Suspended Wind Chamber (Only Clothes Waving by Winds) */}
              <div className="lg:col-span-6 bg-black/60 border border-zinc-800 rounded p-6 flex flex-col justify-between relative overflow-hidden min-h-[50vh]">
                {/* Wind currents animation overlay */}
                <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-30">
                  <div
                    className="absolute h-[1px] bg-gradient-to-r from-transparent via-yellow-500/60 to-transparent w-48 animate-wind-line"
                    style={{
                      top: "25%",
                      animationDuration: windSpeed === "calm" ? "3.5s" : windSpeed === "gale" ? "1.8s" : "0.9s",
                    }}
                  />
                  <div
                    className="absolute h-[1px] bg-gradient-to-r from-transparent via-yellow-500/40 to-transparent w-64 animate-wind-line"
                    style={{
                      top: "50%",
                      animationDuration: windSpeed === "calm" ? "2.8s" : windSpeed === "gale" ? "1.4s" : "0.7s",
                      animationDelay: "0.4s",
                    }}
                  />
                  <div
                    className="absolute h-[1px] bg-gradient-to-r from-transparent via-yellow-500/50 to-transparent w-40 animate-wind-line"
                    style={{
                      top: "75%",
                      animationDuration: windSpeed === "calm" ? "4.5s" : windSpeed === "gale" ? "2.2s" : "1.1s",
                      animationDelay: "0.8s",
                    }}
                  />
                </div>

                {/* Cyber grid and crosshairs */}
                <div className="absolute top-4 left-4 text-[9px] font-mono text-zinc-600 tracking-wider">
                  [CHAMBER_STREAM: susp_drape_active]
                </div>
                <div className="absolute top-4 right-4 text-[9px] font-mono text-yellow-500/50 flex items-center space-x-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-yellow-500 animate-ping" />
                  <span>SIMULATING: {windSpeed.toUpperCase()} WIND</span>
                </div>

                {/* Hanger suspension and clothes display */}
                <div className="flex-1 flex items-center justify-center py-10 relative">
                  {/* Rotating / Swaying Container for macro cloth motion */}
                  <motion.div
                    animate={{
                      y: [0, -10, 0, 10, 0],
                      x: [0, 4, 0, -4, 0],
                      rotate: windSpeed === "calm" ? [-0.5, 0.5, -0.5] : windSpeed === "gale" ? [-2, 2, -2] : [-5, 5, -5],
                    }}
                    transition={{
                      duration: windSpeed === "calm" ? 8 : windSpeed === "gale" ? 4.5 : 2.5,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className="w-64 h-[42vh] flex items-center justify-center"
                  >
                    <GarmentSVG gender={chamberGender} color={chamberColor} />
                  </motion.div>
                </div>

                {/* Control Panel inside chamber */}
                <div className="border-t border-zinc-900 pt-4 flex flex-col md:flex-row gap-4 items-center justify-between font-mono">
                  {/* Wind Velocity Control */}
                  <div className="flex items-center space-x-4">
                    <span className="text-[10px] text-zinc-400 flex items-center space-x-1">
                      <Wind className="w-3 h-3 text-yellow-500" />
                      <span>Wind speed:</span>
                    </span>
                    <div className="flex bg-zinc-900 rounded p-1 border border-zinc-800">
                      {(["calm", "gale", "tempest"] as const).map((speed) => (
                        <button
                          key={speed}
                          onClick={() => setWindSpeed(speed)}
                          className={`px-3 py-1 text-[8px] uppercase tracking-wider transition-all rounded-sm ${
                            windSpeed === speed
                              ? "bg-yellow-500/10 border border-yellow-500/40 text-yellow-500 font-semibold"
                              : "text-zinc-400 hover:text-white border border-transparent"
                          }`}
                        >
                          {speed}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Wind telemetry readouts */}
                  <div className="text-[9px] text-zinc-500 tracking-wider">
                    RESONANCE: {windSpeed === "calm" ? "32Hz" : windSpeed === "gale" ? "74Hz" : "138Hz"} // FLOW: LAMINAR
                  </div>
                </div>
              </div>

              {/* RIGHT: Runway Video Simulation (Model walking from far to close) */}
              <div className="lg:col-span-6 bg-black/60 border border-zinc-800 rounded p-6 flex flex-col justify-between relative overflow-hidden min-h-[50vh]">
                <div className="absolute top-4 left-4 text-[9px] font-mono text-zinc-600 tracking-wider">
                  [RUNWAY_FEED: zoom_sweep_telemetry]
                </div>
                <div className="absolute top-4 right-4 text-[9px] font-mono text-zinc-500">
                  RANGE_FINDER: <span className="text-yellow-500 font-bold">{range}m</span>
                </div>

                {/* Walking Model frame */}
                <div className="flex-1 flex items-center justify-center relative py-6">
                  {/* Cyber HUD focus frame */}
                  <div className="absolute inset-0 border border-zinc-900 pointer-events-none rounded" />
                  <div className="absolute top-6 left-6 w-3 h-3 border-t border-l border-zinc-700 pointer-events-none" />
                  <div className="absolute top-6 right-6 w-3 h-3 border-t border-r border-zinc-700 pointer-events-none" />
                  <div className="absolute bottom-6 left-6 w-3 h-3 border-b border-l border-zinc-700 pointer-events-none" />
                  <div className="absolute bottom-6 right-6 w-3 h-3 border-b border-r border-zinc-700 pointer-events-none" />

                  {/* Scanning lines */}
                  <div className="absolute inset-x-0 top-0 h-[1px] bg-yellow-500/10 pointer-events-none animate-bounce duration-[8s]" />

                  {/* AnimatePresence for Model changing */}
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={`${chamberGender}-${chamberColor}`}
                      initial={{ scale: 0.05, y: 150, opacity: 0, filter: "blur(15px)" }}
                      animate={{
                        scale: [0.05, 0.35, 0.7, 1.05, 1],
                        y: [150, 80, 25, -5, 0],
                        x: [0, -20, 20, -12, 0], // sway
                        filter: [
                          "blur(15px) brightness(0.6)",
                          "blur(8px) brightness(0.8)",
                          "blur(3px) brightness(0.95)",
                          "blur(0px) brightness(1.05)",
                          "blur(0px) brightness(1.0)",
                        ],
                        opacity: [0, 0.5, 0.85, 1, 1],
                      }}
                      exit={{ opacity: 0, scale: 1.15, filter: "blur(10px)" }}
                      transition={{
                        duration: windSpeed === "calm" ? 8 : windSpeed === "gale" ? 5.5 : 3.8,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                      className="relative w-56 h-[40vh] bg-black/40 overflow-hidden border border-zinc-800/50 shadow-2xl rounded"
                    >
                      {/* Model Image */}
                      <img
                        src={activeChamberProduct.image}
                        alt="Runway walk cycle model"
                        className="w-full h-full object-cover select-none pointer-events-none transition-all"
                        style={{ filter: getModelFilter(chamberColor) }}
                      />

                      {/* Blended color overlay for realism */}
                      <div
                        className="absolute inset-0 pointer-events-none mix-blend-color opacity-85 transition-colors duration-500"
                        style={{
                          backgroundColor:
                            chamberColor === "gold"
                              ? "#d4af37"
                              : chamberColor === "onyx"
                              ? "#1a1a1a"
                              : chamberColor === "crimson"
                              ? "#991b1b"
                              : chamberColor === "emerald"
                              ? "#047857"
                              : "#6d28d9",
                        }}
                      />

                      {/* Autofocus cyber bounding target overlays */}
                      <div className="absolute top-[18%] left-[25%] right-[25%] bottom-[45%] border border-dashed border-yellow-500/35 pointer-events-none">
                        <div className="absolute -top-1 -left-1 w-2.5 h-2.5 border-t border-l border-yellow-400" />
                        <div className="absolute -top-1 -right-1 w-2.5 h-2.5 border-t border-r border-yellow-400" />
                        <div className="absolute -bottom-1 -left-1 w-2.5 h-2.5 border-b border-l border-yellow-400" />
                        <div className="absolute -bottom-1 -right-1 w-2.5 h-2.5 border-b border-r border-yellow-400" />
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-yellow-500/60 animate-ping" />
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* HUD Telemetry bottom logs */}
                <div className="border-t border-zinc-900 pt-4 flex items-center justify-between font-mono text-[9px] text-zinc-500">
                  <div>TARGET_LOCK: CONFIRMED</div>
                  <div className="text-yellow-500/60 animate-pulse">AUTOFOCUS_ACTIVE [85mm F/1.2]</div>
                </div>
              </div>
            </div>

            {/* Customizer controls and purchase card details */}
            <div className="mt-8 grid grid-cols-1 md:grid-cols-12 gap-6 items-center border-t border-zinc-800 pt-8 relative z-10">
              {/* Color swatches selector */}
              <div className="md:col-span-4 flex flex-col space-y-3">
                <span className="text-[10px] uppercase font-mono tracking-widest text-zinc-400 flex items-center space-x-1.5">
                  <Sliders className="w-3.5 h-3.5 text-yellow-500" />
                  <span>Couture Colorway:</span>
                </span>
                <div className="flex items-center space-x-3.5">
                  {colorOptions.map((c) => (
                    <button
                      key={c.id}
                      onClick={() => setChamberColor(c.id)}
                      className={`w-6 h-6 rounded-full border transition-all flex items-center justify-center ${
                        chamberColor === c.id
                          ? "border-yellow-500 ring-2 ring-yellow-500/30 scale-110"
                          : `border-zinc-800 hover:border-zinc-500 ${c.id === "onyx" ? "border-zinc-700" : ""}`
                      } ${c.bg}`}
                      title={c.name}
                    >
                      {chamberColor === c.id && <Sparkles className="w-3 h-3 text-white mix-blend-difference" />}
                    </button>
                  ))}
                </div>
              </div>

              {/* Garment details */}
              <div className="md:col-span-5 flex flex-col">
                <div className="flex items-center space-x-2">
                  <span className="text-[10px] font-mono uppercase text-yellow-500/80 bg-yellow-500/10 px-2 py-0.5 border border-yellow-500/20 rounded-sm">
                    {activeChamberProduct.category}
                  </span>
                  <span className="text-[10px] font-mono text-zinc-500">ASSET_{activeChamberProduct.id.toUpperCase()}</span>
                </div>
                <h3 className="text-xl font-serif text-white tracking-wide mt-2">
                  {activeChamberProduct.name}
                </h3>
                <p className="text-xs text-zinc-400 font-sans font-light mt-1 max-w-sm">
                  {activeChamberProduct.description}
                </p>
              </div>

              {/* Purchase button with price display */}
              <div className="md:col-span-3 flex flex-col items-stretch justify-center pt-4 md:pt-0 border-t md:border-t-0 md:border-l border-zinc-800 md:pl-6">
                <div className="flex justify-between items-baseline mb-3 font-serif">
                  <span className="text-zinc-500 text-[10px] uppercase font-mono">Value:</span>
                  <span className="text-2xl font-light text-white">${activeChamberProduct.price.toLocaleString()}</span>
                </div>

                <button
                  onClick={handleChamberPurchase}
                  className="w-full bg-yellow-500 hover:bg-yellow-600 text-black py-3 rounded-sm flex items-center justify-center space-x-2 text-[10px] uppercase tracking-widest font-mono font-bold transition-all border border-yellow-500 hover:shadow-lg"
                >
                  <ShoppingBag className="w-4.5 h-4.5" />
                  <span>Acquire Asset</span>
                </button>
              </div>
            </div>
          </section>
        </section>
      </div>
    </PageTransition>
  );
}
