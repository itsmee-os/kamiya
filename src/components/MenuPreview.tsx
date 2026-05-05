"use client";

import Image from "next/image";

const menuItems = [
  {
    name: "Uni Gunkan Sushi",
    japanese: "ウニ軍艦寿司",
    description: "Generously stuffed with premium sea urchin, atop seasoned shari rice, wrapped in crisp nori",
    image: "https://image.eatencdn.com/image/d8b3b8a0-a1e5-411a-8850-e1f4fb58e056/image.jpg",
    badge: "★ 7.8",
  },
  {
    name: "Shake Nigiri Sushi",
    japanese: "鮭握り寿司",
    description: "Silky fresh salmon over hand-pressed sushi rice — a timeless Japanese classic",
    image: "https://image.eatencdn.com/image/9f077c72-1918-4a0d-a4b9-677098e357de/image.jpg",
    badge: "★ 6.8",
  },
  {
    name: "Shake Sashimi",
    japanese: "鮭刺身",
    description: "Thick-cut premium salmon, served the traditional way — pure and unfussed",
    image: "https://image.eatencdn.com/image/e6c2507f-e172-4e84-af6d-1fce89a792c6/image.jpg",
    badge: "★ 7.5",
  },
  {
    name: "Salmon Teriyaki",
    japanese: "サーモン照り焼き",
    description: "Glazed salmon fillet with a rich teriyaki sauce, served with steamed rice and sides",
    image: "https://images.unsplash.com/photo-1580822184713-fc5400e7fe10?w=600&q=80",
    badge: "Chef&apos;s Pick",
  },
];

export function MenuPreview() {
  return (
    <section id="menu" className="py-24 md:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="text-center mb-16 md:mb-20">
          <p
            className="text-4xl mb-4"
            style={{ fontFamily: "'Noto Serif JP', serif", color: "#6AAD5A" }}
          >
            献立
          </p>
          <h2
            className="text-3xl md:text-5xl font-light text-cream tracking-tight"
            style={{ fontFamily: "'Noto Serif JP', serif" }}
          >
            Our Menu
          </h2>
          <div className="japanese-divider mt-6 max-w-xs mx-auto">
            <span className="text-gold/40 text-xs tracking-[0.3em] uppercase">
              Signature
            </span>
          </div>
          <p className="mt-6 text-cream/50 text-base md:text-lg font-light max-w-2xl mx-auto">
            Each dish is a testament to the art of Japanese cuisine — meticulously
            sourced, thoughtfully prepared, and beautifully presented.
          </p>
        </div>

        {/* Menu Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {menuItems.map((item, index) => (
            <div
              key={item.name}
              className="group relative bg-warm-gray/30 border border-gold/5 hover:border-gold/20 transition-all duration-500 overflow-hidden"
              style={{ animationDelay: `${index * 150}ms` }}
            >
              {/* Image */}
              <div className="relative h-64 overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-warm-gray-dark/90 via-transparent to-transparent" />
                <div className="absolute top-4 right-4">
                  <span
                    className="text-gold/40 text-2xl"
                    style={{ fontFamily: "'Noto Serif JP', serif" }}
                  >
                    {item.japanese}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-cream text-lg font-light tracking-wide">
                    {item.name}
                  </h3>
                  <span className="text-gold text-sm font-light whitespace-nowrap">
                    {item.badge}
                  </span>
                </div>
                <p className="mt-2 text-cream/40 text-sm font-light leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* View Full Menu CTA */}
        <div className="text-center mt-14">
          <a
            href="#reserve"
            className="inline-block px-8 py-3 border border-gold/30 text-gold text-xs tracking-[0.2em] uppercase hover:bg-gold hover:text-background transition-all duration-500"
          >
            View Full Menu
          </a>
        </div>
      </div>
    </section>
  );
}
