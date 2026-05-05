"use client";

import { MapPin, Navigation2, Clock } from "lucide-react";

export function Location() {
  return (
    <section id="location" className="py-24 md:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="text-center mb-16 md:mb-20">
          <p
            className="text-4xl mb-4"
            style={{ fontFamily: "'Noto Serif JP', serif", color: "#6AAD5A" }}
          >
            場所
          </p>
          <h2
            className="text-3xl md:text-5xl font-light text-cream tracking-tight"
            style={{ fontFamily: "'Noto Serif JP', serif" }}
          >
            Find Us
          </h2>
          <div className="japanese-divider mt-6 max-w-xs mx-auto">
            <span className="text-gold/40 text-xs tracking-[0.3em] uppercase">
              Desa ParkCity
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Map Embed */}
          <div className="relative h-[400px] lg:h-full min-h-[400px] bg-warm-gray/30 border border-gold/10 overflow-hidden">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3983.584!2d101.63303!3d3.18579!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31cc491a5773b8e7%3A0x171c399a7de858df!2sKamiya%20Japanese%20Restaurant!5e0!3m2!1sen!2smy!4v1700000000000"
              width="100%"
              height="100%"
              style={{ border: 0, filter: "invert(90%) hue-rotate(180deg) brightness(0.8) contrast(1.2)" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Kamiya Japanese Restaurant Location"
            />
          </div>

          {/* Details */}
          <div className="flex flex-col justify-center gap-10">
            {/* Address */}
            <div className="flex gap-5">
              <div className="flex-shrink-0 w-12 h-12 flex items-center justify-center border border-gold/20">
                <MapPin className="text-gold" size={20} />
              </div>
              <div>
                <h3 className="text-cream text-lg font-light tracking-wide mb-2">
                  Address
                </h3>
                <p className="text-cream/50 text-sm font-light leading-relaxed">
                  Unit G-G-15, Gurney Block
                  <br />
                  Plaza Arkadia, No. 3 Jalan Intisari Perdana
                  <br />
                  Desa ParkCity, 52200 Kuala Lumpur
                </p>
              </div>
            </div>

            {/* Hours */}
            <div className="flex gap-5">
              <div className="flex-shrink-0 w-12 h-12 flex items-center justify-center border border-gold/20">
                <Clock className="text-gold" size={20} />
              </div>
              <div>
                <h3 className="text-cream text-lg font-light tracking-wide mb-2">
                  Opening Hours
                </h3>
                <div className="space-y-1">
                  <div className="flex justify-between gap-8">
                    <span className="text-cream/50 text-sm font-light">
                      Lunch
                    </span>
                    <span className="text-cream/70 text-sm font-light">
                      11:30 AM – 2:30 PM
                    </span>
                  </div>
                  <div className="flex justify-between gap-8">
                    <span className="text-cream/50 text-sm font-light">
                      Dinner
                    </span>
                    <span className="text-cream/70 text-sm font-light">
                      6:00 PM – 10:00 PM
                    </span>
                  </div>
                  <div className="flex justify-between gap-8">
                    <span className="text-cream/50 text-sm font-light">
                      Closed
                    </span>
                    <span className="text-cream/70 text-sm font-light">
                      Mondays
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Directions */}
            <div className="flex gap-5">
              <div className="flex-shrink-0 w-12 h-12 flex items-center justify-center border border-gold/20">
                <Navigation2 className="text-gold" size={20} />
              </div>
              <div>
                <h3 className="text-cream text-lg font-light tracking-wide mb-2">
                  Getting Here
                </h3>
                <p className="text-cream/50 text-sm font-light leading-relaxed">
                  Located in the Gurney Block of Plaza Arkadia, Desa ParkCity.
                  Dine with a view of the beautiful Arkadia park environment.
                  Ample parking available at the basement and open-air car park.
                </p>
              </div>
            </div>

            {/* CTA */}
            <a
              href="https://maps.google.com/?q=3.185787,101.635232"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-8 py-3 border border-gold/30 text-gold text-xs tracking-[0.2em] uppercase hover:bg-gold hover:text-background transition-all duration-500 self-start"
            >
              <Navigation2 size={14} />
              Get Directions
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
