"use client";

import React, { useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingBag, Sun, Moon, User, X, Plus, Minus, Trash } from "lucide-react";
import { useApp, Department } from "@/context/AppContext";
import { MagneticButton } from "../ui/MagneticButton";
import { ScrambleText } from "../ui/ScrambleText";

export function Navbar() {
  const router = useRouter();
  const pathname = usePathname();
  const { 
    theme, 
    toggleTheme, 
    department, 
    triggerLoader, 
    cart, 
    addToCart, 
    removeFromCart 
  } = useApp();

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false);

  // Authentication Mock States
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState("");

  const handleDeptClick = (dept: Department, path: string) => {
    if (pathname === path) return;
    triggerLoader(dept, () => {
      router.push(path);
    });
  };

  const cartTotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

  // Auth Handling
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError("");
    try {
      const res = await fetch("/api/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
      const data = await res.json();
      if (res.ok) {
        setIsLoggedIn(true);
        setIsAuthOpen(false);
        setUsername("");
        setPassword("");
      } else {
        setAuthError(data.error || "Authentication failed");
      }
    } catch {
      setAuthError("Failed to connect to authentication server");
    }
  };

  const handleLogout = async () => {
    await fetch("/api/auth", { method: "DELETE" });
    setIsLoggedIn(false);
  };

  // Dynamic Styles by Department
  const getNavClasses = () => {
    switch (department) {
      case "tech":
        return "border-b border-border font-mono tracking-tight";
      case "apparel":
        return "border-none font-sans";
      case "kids":
        return "border-b border-dashed border-border/80 font-sans";
      case "vip":
        return "border-b border-double border-amber-500/20 font-serif tracking-widest";
      case "reserve":
        return "border-b border-double border-yellow-500/20 font-serif tracking-[0.15em]";
      default:
        return "border-b border-border/30 font-sans";
    }
  };

  const getLogoStyle = () => {
    switch (department) {
      case "tech":
        return "font-mono font-bold tracking-widest uppercase text-xl";
      case "apparel":
        return "font-serif italic tracking-[0.3em] text-2xl lowercase";
      case "kids":
        return "font-sans font-black tracking-normal text-2xl uppercase";
      case "vip":
        return "font-serif tracking-[0.3em] text-2xl uppercase font-bold text-amber-600 dark:text-amber-400";
      case "reserve":
        return "font-serif tracking-[0.4em] text-2xl uppercase font-bold text-yellow-600 dark:text-yellow-400";
      default:
        return "font-serif tracking-[0.25em] text-2xl uppercase font-light";
    }
  };

  return (
    <>
      <header className={`sticky top-0 z-40 w-full bg-background/80 backdrop-blur-md transition-all duration-300 ${getNavClasses()}`}>
        <div className="mx-auto max-w-7xl px-6 h-20 flex items-center justify-between">
          {/* Logo / Home */}
          <button 
            onClick={() => handleDeptClick("home", "/")} 
            className="flex items-center space-x-2 focus:outline-none"
          >
            <span className={getLogoStyle()}>
              {department === "apparel" ? "aura" : department === "tech" ? "AURA_SYSTEM" : department === "vip" ? "AURA_VIP" : department === "reserve" ? "AURA_RESERVE" : "AURA"}
            </span>
          </button>

          {/* Department Selection */}
          <nav className="hidden md:flex items-center space-x-8">
            <button
              onClick={() => handleDeptClick("apparel", "/apparel")}
              className={`text-sm uppercase tracking-[0.2em] transition-all hover:opacity-100 ${
                pathname === "/apparel" ? "font-bold opacity-100" : "opacity-60"
              }`}
            >
              <ScrambleText text="Apparel" triggerOnHover={pathname !== "/apparel"} />
            </button>
            <button
              onClick={() => handleDeptClick("kids", "/kids")}
              className={`text-sm uppercase tracking-[0.2em] transition-all hover:opacity-100 ${
                pathname === "/kids" ? "font-bold opacity-100" : "opacity-60"
              }`}
            >
              <ScrambleText text="Kids" triggerOnHover={pathname !== "/kids"} />
            </button>
            <button
              onClick={() => handleDeptClick("tech", "/tech")}
              className={`text-sm uppercase tracking-[0.2em] transition-all hover:opacity-100 ${
                pathname === "/tech" ? "font-bold opacity-100" : "opacity-60"
              }`}
            >
              <ScrambleText text="Premium Tech" triggerOnHover={pathname !== "/tech"} />
            </button>
            <button
              onClick={() => handleDeptClick("vip", "/vip")}
              className={`text-sm uppercase tracking-[0.2em] transition-all hover:opacity-100 ${
                pathname === "/vip" ? "font-bold opacity-100 text-amber-600 dark:text-amber-400" : "opacity-60"
              }`}
            >
              <ScrambleText text="VIP Salon" triggerOnHover={pathname !== "/vip"} />
            </button>
            <button
              onClick={() => handleDeptClick("reserve", "/reserve")}
              className={`text-sm uppercase tracking-[0.2em] transition-all hover:opacity-100 ${
                pathname === "/reserve" ? "font-bold opacity-100 text-yellow-600 dark:text-yellow-400" : "opacity-60"
              }`}
            >
              <ScrambleText text="Haute Couture" triggerOnHover={pathname !== "/reserve"} />
            </button>
          </nav>

          {/* Utilities */}
          <div className="flex items-center space-x-4">
            {/* Theme Toggle */}
            <MagneticButton 
              onClick={toggleTheme} 
              className="w-10 h-10 border border-border/60 rounded-full hover:border-foreground"
            >
              <motion.div
                initial={false}
                animate={{ rotate: theme === "dark" ? 180 : 0 }}
                transition={{ type: "spring", stiffness: 200, damping: 10 }}
              >
                {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
              </motion.div>
            </MagneticButton>

            {/* Auth Indicator */}
            <MagneticButton 
              onClick={() => isLoggedIn ? handleLogout() : setIsAuthOpen(true)}
              className="w-10 h-10 border border-border/60 rounded-full hover:border-foreground relative"
            >
              {isLoggedIn ? (
                <span className="text-[10px] font-bold uppercase text-emerald-500">ON</span>
              ) : (
                <User size={18} />
              )}
            </MagneticButton>

            {/* Shopping Cart Trigger */}
            <MagneticButton 
              onClick={() => setIsCartOpen(true)}
              className="w-10 h-10 border border-border/60 rounded-full hover:border-foreground relative"
            >
              <ShoppingBag size={18} />
              {cart.length > 0 && (
                <motion.span 
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-1 -right-1 bg-foreground text-background text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center border border-background"
                >
                  {cart.length}
                </motion.span>
              )}
            </MagneticButton>
          </div>
        </div>
      </header>

      {/* Cart Drawer */}
      <AnimatePresence>
        {isCartOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsCartOpen(false)}
              className="fixed inset-0 z-50 bg-black"
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed right-0 top-0 bottom-0 z-50 w-full max-w-md bg-background border-l border-border p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between border-b border-border pb-4 mb-6">
                  <h2 className="text-xl font-serif tracking-wider uppercase">Your Selection</h2>
                  <button onClick={() => setIsCartOpen(false)} className="hover:opacity-60">
                    <X size={24} />
                  </button>
                </div>

                {cart.length === 0 ? (
                  <div className="text-center py-20 text-muted">
                    <p className="font-serif italic text-lg">Your cart is currently empty.</p>
                  </div>
                ) : (
                  <div className="space-y-4 max-h-[60vh] overflow-y-auto pr-2">
                    {cart.map((item) => (
                      <div key={item.id} className="flex space-x-4 border-b border-border/40 pb-4">
                        <img src={item.image} alt={item.name} className="w-16 h-16 object-cover bg-card border border-border/50" />
                        <div className="flex-1">
                          <h4 className="font-sans font-medium text-sm">{item.name}</h4>
                          <p className="text-[10px] text-muted uppercase mt-0.5">Dept: {item.department}</p>
                          <div className="flex items-center justify-between mt-2">
                            <span className="text-sm font-semibold">${item.price}</span>
                            <div className="flex items-center space-x-2 border border-border rounded-full px-2 py-0.5">
                              <button onClick={() => addToCart({ ...item, quantity: -1 })} disabled={item.quantity <= 1}>
                                <Minus size={12} />
                              </button>
                              <span className="text-xs w-4 text-center">{item.quantity}</span>
                              <button onClick={() => addToCart({ ...item, quantity: 1 })}>
                                <Plus size={12} />
                              </button>
                            </div>
                            <button onClick={() => removeFromCart(item.id)} className="text-muted hover:text-foreground">
                              <Trash size={14} />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {cart.length > 0 && (
                <div className="border-t border-border pt-4 mt-6">
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-sm uppercase tracking-widest text-muted">Total</span>
                    <span className="text-xl font-bold">${cartTotal.toFixed(2)}</span>
                  </div>
                  
                  {/* Checkout Stripe Simulator CTA */}
                  <MagneticButton 
                    onClick={async () => {
                      const res = await fetch("/api/checkout", {
                        method: "POST",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify({ 
                          cart: cart.map(item => ({ id: item.id, qty: item.quantity })),
                          email: "buyer@aura.luxury" 
                        }),
                      });
                      const data = await res.json();
                      alert(data.message || data.error);
                    }}
                    className="w-full bg-foreground text-background py-4 uppercase tracking-[0.2em] font-medium text-xs hover:bg-foreground/90"
                  >
                    Confirm Secure Purchase
                  </MagneticButton>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Auth Modal */}
      <AnimatePresence>
        {isAuthOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsAuthOpen(false)}
              className="fixed inset-0 z-50 bg-black"
            />
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 w-full max-w-sm bg-background border border-border p-8 rounded-lg shadow-2xl"
            >
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-lg font-serif tracking-widest uppercase">Secure Login</h3>
                <button onClick={() => setIsAuthOpen(false)}>
                  <X size={20} />
                </button>
              </div>

              {authError && (
                <div className="mb-4 text-xs text-red-500 border border-red-500/20 bg-red-500/5 px-3 py-2 rounded">
                  {authError}
                </div>
              )}

              <form onSubmit={handleLogin} className="space-y-4">
                <div>
                  <label className="block text-[10px] uppercase tracking-widest text-muted mb-1">Username</label>
                  <input
                    type="text"
                    required
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    className="w-full bg-card border border-border/80 px-3 py-2 text-sm outline-none focus:border-foreground"
                    placeholder="e.g. admin"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase tracking-widest text-muted mb-1">Password</label>
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full bg-card border border-border/80 px-3 py-2 text-sm outline-none focus:border-foreground"
                    placeholder="e.g. securepass"
                  />
                </div>
                
                <MagneticButton 
                  type="submit" 
                  className="w-full bg-foreground text-background py-3 uppercase tracking-widest text-[10px] font-bold mt-4"
                >
                  Authenticate
                </MagneticButton>
              </form>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
