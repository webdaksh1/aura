"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

export type Department = "apparel" | "kids" | "tech" | "vip" | "reserve" | "home";
export type Theme = "light" | "dark";

export interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
  department: Department;
  size?: string;
  color?: string;
}

interface AppContextProps {
  theme: Theme;
  toggleTheme: () => void;
  department: Department;
  setDepartment: (dept: Department) => void;
  isLoaderActive: boolean;
  loaderTarget: Department | null;
  triggerLoader: (targetDept: Department, onComplete: () => void) => void;
  cart: CartItem[];
  addToCart: (item: CartItem) => void;
  removeFromCart: (id: string) => void;
  clearCart: () => void;
}

const AppContext = createContext<AppContextProps | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>("dark"); // Defaulting to premium dark mode
  const [department, setDepartmentState] = useState<Department>("home");
  const [isLoaderActive, setIsLoaderActive] = useState<boolean>(false);
  const [loaderTarget, setLoaderTarget] = useState<Department | null>(null);
  const [cart, setCart] = useState<CartItem[]>([]);

  // Toggle Theme
  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  // Sync theme class to document element
  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
      root.classList.remove("light");
    } else {
      root.classList.add("light");
      root.classList.remove("dark");
    }
  }, [theme]);

  // Set Department
  const setDepartment = (dept: Department) => {
    setDepartmentState(dept);
  };

  // Trigger loader transitions between departments
  const triggerLoader = (targetDept: Department, onComplete: () => void) => {
    setLoaderTarget(targetDept);
    setIsLoaderActive(true);
    
    // Simulate loading duration for the visual aesthetic transition
    setTimeout(() => {
      onComplete();
      setDepartmentState(targetDept);
      setTimeout(() => {
        setIsLoaderActive(false);
        setLoaderTarget(null);
      }, 800); // Hold briefly after route switch to let exit anim play
    }, 2000); // 2 seconds of beautiful custom SVG loader
  };

  // Cart operations
  const addToCart = (newItem: CartItem) => {
    setCart((prev) => {
      const exists = prev.find((item) => item.id === newItem.id);
      if (exists) {
        return prev.map((item) =>
          item.id === newItem.id
            ? { ...item, quantity: item.quantity + newItem.quantity }
            : item
        );
      }
      return [...prev, newItem];
    });
  };

  const removeFromCart = (id: string) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const clearCart = () => {
    setCart([]);
  };

  return (
    <AppContext.Provider
      value={{
        theme,
        toggleTheme,
        department,
        setDepartment,
        isLoaderActive,
        loaderTarget,
        triggerLoader,
        cart,
        addToCart,
        removeFromCart,
        clearCart,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useApp must be used within an AppProvider");
  }
  return context;
}
