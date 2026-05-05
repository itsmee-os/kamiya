"use client";

import Image from "next/image";
import { ChevronDown } from "lucide-react";

export function Hero() {
  return (
    <section className="relative h-screen w-full overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=1920&q=80"
          alt="Premium Japanese cuisine"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/40 to-background" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/60 via-transparent to-background/60" />
      </div>

      {/* Content */}
      <div className="relative h-full flex flex-col items-center justify-center text-center px-6">
        {/* Logo */}
        <div className="mb-6 animate-fade-in">
          <img
            src="/kamiya-logo.jpg"
            alt="Kamiya"
            className="w-28 h-28 md:w-36 md:h-36 rounded-full object-cover mx-auto shadow-2xl"
          />
        </div>

        {/* Decorative Line */}
        <div className="w-16 h-px bg-gold/40 mb-8 animate-fade-in-delay-1" />

        {/* Headline */}
        <h1
          className="text-4xl md:text-6xl lg:text-7xl font-light text-cream tracking-tight leading-tight max-w-4xl animate-fade-in-delay-1"
          style={{ fontFamily: "'Noto Serif JP', serif" }}
        >
          Authentic Japanese Cuisine
          <br />
          <span className="text-gold">in Desa ParkCity</span>
        </h1>

        {/* Subtitle */}
        <p className="mt-6 text-cream/60 text-lg md:text-xl font-light tracking-wide max-w-xl animate-fade-in-delay-2">
          World-class authentic Japanese cuisine — every dish crafted with exceptional flavour
        </p>

        {/* CTA */}
        <a
          href="#reserve"
          className="mt-10 px-10 py-4 border border-gold text-gold text-sm tracking-[0.25em] uppercase hover:bg-gold hover:text-background transition-all duration-500 animate-fade-in-delay-3"
        >
          Reserve Now
        </a>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-fade-in-delay-3">
        <span className="text-cream/30 text-[10px] tracking-[0.3em] uppercase">
          Scroll
        </span>
        <ChevronDown className="text-gold/40 animate-bounce" size={20} />
      </div>
    </section>
  );
}
