"use client";

import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import Image from "next/image";

const navLinks = [
  { label: "Menu", href: "#menu" },
  { label: "Experience", href: "#experience" },
  { label: "Reserve", href: "#reserve" },
  { label: "Location", href: "#location" },
];

export function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-background/90 backdrop-blur-md border-b border-gold/10"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <a href="#" className="flex items-center">
            <Image
              src="/kamiya-logo.jpg"
              alt="Kamiya Japanese Restaurant"
              width={56}
              height={56}
              className="rounded-full object-cover"
              priority
            />
            <span className="ml-3 hidden sm:block text-cream text-xs font-light tracking-[0.25em] uppercase opacity-70">
              Japanese Restaurant
            </span>
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-10">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-cream/70 text-sm tracking-[0.15em] uppercase hover:text-gold transition-colors duration-300"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#reserve"
              className="ml-4 px-6 py-2.5 border border-gold/40 text-gold text-xs tracking-[0.2em] uppercase hover:bg-gold hover:text-background transition-all duration-300"
            >
              Reserve a Table
            </a>
          </div>

          {/* Mobile Toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden text-cream/70 hover:text-gold transition-colors"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden bg-background/95 backdrop-blur-md border-t border-gold/10">
          <div className="px-6 py-8 flex flex-col gap-6">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="text-cream/70 text-sm tracking-[0.15em] uppercase hover:text-gold transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#reserve"
              onClick={() => setMobileOpen(false)}
              className="mt-2 px-6 py-3 border border-gold/40 text-gold text-xs tracking-[0.2em] uppercase text-center hover:bg-gold hover:text-background transition-all duration-300"
            >
              Reserve a Table
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
