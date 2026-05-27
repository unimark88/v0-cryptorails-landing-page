"use client";

import Link from "next/link";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { ThemeToggle } from "@/components/theme-toggle";

function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

interface SiteHeaderProps {
  activePage?: "product" | "how-it-works" | "solutions" | "developers" | "faq";
}

export function SiteHeader({ activePage }: SiteHeaderProps) {
  const { theme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const isDark = mounted ? theme === "dark" : true;

  const navLinks = [
    { href: "/product", label: "Product", key: "product" },
    { href: "/how-it-works", label: "How it works", key: "how-it-works" },
    { href: "/solutions", label: "Solutions", key: "solutions" },
    { href: "/developers", label: "Developers", key: "developers" },
    { href: "/faq", label: "FAQ", key: "faq" },
  ];

  return (
    <header className={cn("sticky top-0 z-50 border-b backdrop-blur-md", isDark ? "border-slate-800/50 bg-[#050816]/80" : "border-slate-200/50 bg-white/80")}>
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4 sm:h-16 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-1.5">
          <img src="/logo.png" alt="CryptoRails Logo" width={32} height={32} className="h-8 w-8 object-contain sm:h-9 sm:w-9" />
          <span className={cn("text-base font-semibold tracking-tight sm:text-lg", isDark ? "text-slate-50" : "text-slate-800")}>CryptoRails</span>
        </Link>
        <nav className="hidden items-center gap-6 md:flex lg:gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.key}
              href={link.href}
              className={cn(
                "text-sm font-medium transition",
                activePage === link.key
                  ? "text-blue-400"
                  : isDark
                  ? "text-slate-300 hover:text-white"
                  : "text-slate-600 hover:text-slate-900"
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <ThemeToggle />
          <Link href="/#contact" className="rounded-lg bg-gradient-to-r from-blue-600 to-cyan-500 px-3 py-1.5 text-xs font-medium text-white transition hover:opacity-90 sm:px-4 sm:py-2 sm:text-sm">
            Contact Sales
          </Link>
        </div>
      </div>
    </header>
  );
}

export function SiteFooter() {
  const { theme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const isDark = mounted ? theme === "dark" : true;

  return (
    <footer className={cn("border-t py-8 sm:py-12", isDark ? "border-slate-800" : "border-slate-200")}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-3 sm:flex-row sm:gap-4">
          <Link href="/" className="flex items-center gap-1.5">
            <img src="/logo.png" alt="CryptoRails Logo" width={32} height={32} className="h-8 w-8 object-contain sm:h-9 sm:w-9" />
            <span className={cn("text-base font-semibold sm:text-lg", isDark ? "text-slate-50" : "text-slate-800")}>CryptoRails</span>
          </Link>
          <p className={cn("text-xs sm:text-sm", isDark ? "text-slate-500" : "text-slate-500")}>© 2024 CryptoRails. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

export function PageWrapper({ children }: { children: React.ReactNode }) {
  const { theme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const isDark = mounted ? theme === "dark" : true;

  return (
    <div className={cn("min-h-screen", isDark ? "bg-[#050816] text-slate-100" : "bg-slate-50 text-slate-800")}>
      {children}
    </div>
  );
}

export function useDarkMode() {
  const { theme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return mounted ? theme === "dark" : true;
}
