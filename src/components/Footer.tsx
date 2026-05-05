import { Camera } from "lucide-react";
import Image from "next/image";

export function Footer() {
  return (
    <footer className="py-12 bg-warm-gray-dark/80 border-t border-gold/5">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <Image
              src="/kamiya-logo.jpg"
              alt="Kamiya Japanese Restaurant"
              width={48}
              height={48}
              className="rounded-full object-cover"
            />
            <span className="text-cream/50 text-[10px] font-light tracking-[0.2em] uppercase">
              Kamiya Japanese Restaurant
            </span>
          </div>

          {/* Social / Links */}
          <div className="flex items-center gap-8">
            <a
              href="https://www.facebook.com/Kamiya.KL/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-cream/30 hover:text-gold transition-colors"
              aria-label="Facebook"
            >
              <Camera size={18} />
            </a>
            <span className="text-cream/20 text-sm">|</span>
            <a
              href="#menu"
              className="text-cream/30 text-xs tracking-[0.15em] uppercase hover:text-gold transition-colors"
            >
              Menu
            </a>
            <a
              href="#reserve"
              className="text-cream/30 text-xs tracking-[0.15em] uppercase hover:text-gold transition-colors"
            >
              Reserve
            </a>
            <a
              href="#location"
              className="text-cream/30 text-xs tracking-[0.15em] uppercase hover:text-gold transition-colors"
            >
              Location
            </a>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-10 pt-6 border-t border-gold/5 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-cream/20 text-xs font-light">
            &copy; {new Date().getFullYear()} Kamiya Japanese Restaurant. All
            rights reserved.
          </p>
          <p className="text-cream/20 text-[10px] font-light tracking-wide">
            Plaza Arkadia, Desa ParkCity, Kuala Lumpur
          </p>
        </div>
      </div>
    </footer>
  );
}
