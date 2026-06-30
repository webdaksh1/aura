import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
});

export const metadata: Metadata = {
  title: "AURA - Next-Gen Luxury E-commerce",
  description: "Immersive multi-department luxury shopping experience powered by high-end typography and interactive design.",
};

import { AppProvider } from "@/context/AppContext";
import { Navbar } from "@/components/layout/Navbar";
import { LoaderManager } from "@/components/loaders/LoaderManager";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-background text-foreground transition-colors duration-500">
        <AppProvider>
          <Navbar />
          <main className="flex-1 flex flex-col">
            {children}
          </main>
          <LoaderManager />
        </AppProvider>
      </body>
    </html>
  );
}
