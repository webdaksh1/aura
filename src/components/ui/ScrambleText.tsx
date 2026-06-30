"use client";

import React, { useState, useEffect, useRef } from "react";

interface ScrambleTextProps {
  text: string;
  className?: string;
  scrambleSpeed?: number;
  duration?: number;
  triggerOnHover?: boolean;
}

const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+{}|:<>?-=[]\\;',./";

export function ScrambleText({
  text,
  className = "",
  scrambleSpeed = 30,
  duration = 800,
  triggerOnHover = true,
}: ScrambleTextProps) {
  const [displayText, setDisplayText] = useState(text);
  const [isScrambling, setIsScrambling] = useState(false);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const startScramble = () => {
    if (isScrambling) return;
    setIsScrambling(true);

    let start = Date.now();
    
    intervalRef.current = setInterval(() => {
      const timeElapsed = Date.now() - start;
      const progress = timeElapsed / duration;

      if (progress >= 1) {
        setDisplayText(text);
        setIsScrambling(false);
        if (intervalRef.current) clearInterval(intervalRef.current);
        return;
      }

      const scrambled = text
        .split("")
        .map((char, index) => {
          // Keep spaces as spaces
          if (char === " ") return " ";
          
          // Determine if we should reveal the real character
          const revealThreshold = progress * text.length;
          if (index < revealThreshold) {
            return char;
          }
          
          // Otherwise return a random character
          return CHARS[Math.floor(Math.random() * CHARS.length)];
        })
        .join("");

      setDisplayText(scrambled);
    }, scrambleSpeed);
  };

  useEffect(() => {
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  return (
    <span
      className={`inline-block ${className}`}
      onMouseEnter={triggerOnHover ? startScramble : undefined}
    >
      {displayText}
    </span>
  );
}
