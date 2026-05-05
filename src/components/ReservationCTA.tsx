"use client";

import Image from "next/image";
import { MessageCircle, Phone, Clock, Users } from "lucide-react";

export function ReservationCTA() {
  return (
    <section id="reserve" className="relative py-24 md:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1611143669185-af224c5e3252?w=1600&q=80"
          alt="Japanese dining atmosphere"
          fill
          className="object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background/80 to-background" />
      </div>

      <div className="relative max-w-4xl mx-auto px-6 md:px-12 text-center">
        {/* Header */}
        <p
          className="text-4xl mb-4"
          style={{ fontFamily: "'Noto Serif JP', serif", color: "#6AAD5A" }}
        >
          予約
        </p>
        <h2
          className="text-3xl md:text-5xl font-light text-cream tracking-tight mb-4"
          style={{ fontFamily: "'Noto Serif JP', serif" }}
        >
          Reserve Your Experience
        </h2>
        <div className="japanese-divider mt-4 mb-8 max-w-xs mx-auto">
          <span className="text-gold/40 text-xs tracking-[0.3em] uppercase">
            Private Dining
          </span>
        </div>
        <p className="text-cream/50 text-base md:text-lg font-light max-w-2xl mx-auto mb-12">
          Whether it&apos;s an intimate dinner for two or a private gathering,
          our team is here to craft an unforgettable evening for you.
        </p>

        {/* Quick Info */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-14 max-w-2xl mx-auto">
          <div className="flex flex-col items-center gap-2 p-4">
            <Clock className="text-gold/60" size={22} />
            <span className="text-cream/70 text-sm font-light">
              Lunch 11:30 – 14:30
            </span>
            <span className="text-cream/70 text-sm font-light">
              Dinner 18:00 – 22:00
            </span>
          </div>
          <div className="flex flex-col items-center gap-2 p-4">
            <Users className="text-gold/60" size={22} />
            <span className="text-cream/70 text-sm font-light">
              Up to 20 guests
            </span>
            <span className="text-cream/70 text-sm font-light">
              Private room available
            </span>
          </div>
          <div className="flex flex-col items-center gap-2 p-4">
            <Phone className="text-gold/60" size={22} />
            <span className="text-cream/70 text-sm font-light">
              +60 12-345 6789
            </span>
            <span className="text-cream/70 text-sm font-light">
              Daily reservations
            </span>
          </div>
        </div>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="https://wa.me/60123456789?text=Hi%20Kamiya%2C%20I%20would%20like%20to%20make%20a%20reservation."
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 px-8 py-4 bg-[#25D366] text-white text-sm tracking-[0.15em] uppercase hover:bg-[#20BD5A] transition-all duration-300 w-full sm:w-auto justify-center"
          >
            <MessageCircle size={18} />
            Reserve via WhatsApp
          </a>
          <a
            href="tel:+60123456789"
            className="flex items-center gap-3 px-8 py-4 border border-gold/40 text-gold text-sm tracking-[0.15em] uppercase hover:bg-gold hover:text-background transition-all duration-500 w-full sm:w-auto justify-center"
          >
            <Phone size={18} />
            Call Us
          </a>
        </div>
      </div>
    </section>
  );
}
