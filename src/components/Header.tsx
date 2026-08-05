"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Droplets } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const navItems = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Products", href: "/products" },
  { label: "Projects", href: "/projects" },
  { label: "Reviews", href: "/reviews" },
  { label: "Contact Us", href: "/contact" },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-white/85 backdrop-blur-md">
      <div className="max-container flex h-20 items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 group" aria-label="Popli Solutions Home">
          <div className="flex items-center justify-center w-10 h-10 rounded-tile bg-ink text-white group-hover:bg-deep transition-colors">
            <Droplets className="w-5 h-5" />
          </div>
          <div className="flex flex-col">
            <span className="flex items-center gap-1.5 text-lg font-heading font-semibold tracking-tight text-ink leading-tight">
              Popli Solutions
              <span className="w-1.5 h-1.5 rounded-full bg-aqua" />
            </span>
            <span className="text-[10px] font-medium text-secondary uppercase tracking-[0.18em] leading-tight">
              Complete Water Solutions
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-7" aria-label="Main navigation">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative text-sm font-medium transition-colors duration-200 ${
                  isActive
                    ? "text-ink"
                    : "text-secondary hover:text-ink"
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="activeNav"
                    className="absolute -bottom-1.5 left-0 right-0 h-0.5 bg-aqua rounded-full"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Desktop CTA */}
        <Link
          href="/contact"
          className="press hidden lg:inline-flex items-center rounded-button bg-ink px-5 py-2.5 text-sm font-semibold text-white hover:bg-deep"
        >
          Get a Quote
        </Link>

        {/* Mobile Menu Button */}
        <button
          className="lg:hidden press flex items-center justify-center w-10 h-10 text-text-primary"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden border-t border-border bg-white overflow-hidden"
          >
            <nav className="flex flex-col px-4 py-4 gap-1">
              {navItems.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`px-4 py-3 rounded-tile text-sm font-medium transition-colors ${
                      isActive
                        ? "bg-mist text-ink"
                        : "text-secondary hover:bg-section hover:text-ink"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
              <Link
                href="/contact"
                onClick={() => setMobileOpen(false)}
                className="press mt-2 rounded-button bg-ink px-6 py-3 text-center text-sm font-semibold text-white hover:bg-deep"
              >
                Get a Quote
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
