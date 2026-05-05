"use client";

import Image from "next/image";

const experiences = [
  {
    image: "https://ak-d.tripcdn.com/images/1i6662215bgsheoww29A9_R_600_400_R5_Q90.jpg",
    title: "Warm Ambience",
    description:
      "Nicely renovated with a relaxed, comfortable feel — the perfect setting to savour authentic Japanese cuisine.",
  },
  {
    image: "https://image.eatencdn.com/image/70f5bf8f-fc15-4ff9-82d4-e731ceed8f19/image.jpg",
    title: "True to Tradition",
    description:
      "Every dish stays true to Japanese culinary heritage — no shortcuts, no fusion, just exceptional authentic flavour.",
  },
  {
    image: "https://media.edgeprop.my/s3fs-public/field/image/20200206_peo_sitevisit_plazaarkadia4_lyy_tep.jpg",
    title: "Beautiful Surroundings",
    description:
      "Nestled in Gurney Block, Plaza Arkadia — dine with a view of the beautiful Desa ParkCity environment.",
  },
];

export function Experience() {
  return (
    <section id="experience" className="py-24 md:py-32 bg-warm-gray-dark/50">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="text-center mb-16 md:mb-20">
          <p
            className="text-4xl mb-4"
            style={{ fontFamily: "'Noto Serif JP', serif", color: "#6AAD5A" }}
          >
            体験
          </p>
          <h2
            className="text-3xl md:text-5xl font-light text-cream tracking-tight"
            style={{ fontFamily: "'Noto Serif JP', serif" }}
          >
            The Experience
          </h2>
          <div className="japanese-divider mt-6 max-w-xs mx-auto">
            <span className="text-gold/40 text-xs tracking-[0.3em] uppercase">
              Artistry
            </span>
          </div>
        </div>

        {/* Featured Large Image */}
        <div className="relative h-[50vh] md:h-[60vh] mb-12 overflow-hidden">
          <Image
            src="https://ak-d.tripcdn.com/images/1i6662215bgsheoww29A9_R_600_400_R5_Q90.jpg"
            alt="Kamiya Japanese Restaurant at Plaza Arkadia"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-8 md:p-14">
            <blockquote
              className="text-cream/90 text-xl md:text-3xl font-light leading-relaxed max-w-3xl italic"
              style={{ fontFamily: "'Noto Serif JP', serif" }}
            >
              &ldquo;A must-visit spot for true Japanese food lovers — every dish
              is crafted with exceptional flavour.&rdquo;
            </blockquote>
            <p className="mt-4 text-gold/60 text-sm tracking-[0.2em] uppercase">
              — Plaza Arkadia, Desa ParkCity
            </p>
          </div>
        </div>

        {/* Experience Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {experiences.map((exp) => (
            <div key={exp.title} className="group">
              <div className="relative h-72 overflow-hidden mb-6">
                <Image
                  src={exp.image}
                  alt={exp.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-background/20 group-hover:bg-background/10 transition-colors duration-500" />
              </div>
              <h3
                className="text-cream text-xl font-light tracking-wide mb-3"
                style={{ fontFamily: "'Noto Serif JP', serif" }}
              >
                {exp.title}
              </h3>
              <p className="text-cream/50 text-sm font-light leading-relaxed">
                {exp.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
