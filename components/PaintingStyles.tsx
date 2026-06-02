"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Link from "next/link";

const styles = [
  {
    name: "Oil Painting",
    slug: "oil",
    description: "Rich, textured & timeless",
    gradient: "linear-gradient(135deg, #7B3A1A 0%, #C47A35 50%, #E8A830 100%)",
    tag: "Most Popular",
  },
  {
    name: "Watercolor",
    slug: "watercolor",
    description: "Soft, dreamy & ethereal",
    gradient: "linear-gradient(135deg, #0D3B6E 0%, #1A6B9A 50%, #4DBCD4 100%)",
  },
  {
    name: "Acrylic",
    slug: "acrylic",
    description: "Bold, vibrant & contemporary",
    gradient: "linear-gradient(135deg, #6B0F4E 0%, #C0315A 50%, #FF7B54 100%)",
  },
  {
    name: "Charcoal Sketch",
    slug: "charcoal",
    description: "Raw, dramatic & expressive",
    gradient: "linear-gradient(135deg, #1A1A1A 0%, #555 50%, #999 100%)",
  },
  {
    name: "Impressionist",
    slug: "impressionist",
    description: "Loose, luminous & romantic",
    gradient: "linear-gradient(135deg, #1B4D3E 0%, #2E8B57 50%, #90EE90 100%)",
  },
  {
    name: "Digital Art",
    slug: "digital",
    description: "Clean, precise & modern",
    gradient: "linear-gradient(135deg, #1A0A3E 0%, #4B0082 50%, #7B68EE 100%)",
  },
];

export default function PaintingStyles() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} className="py-24 bg-canvas-dark">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="text-gold text-xs uppercase tracking-[0.18em] font-semibold">
            Styles
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-cream mt-3">
            Choose Your <span className="text-gold">Style</span>
          </h2>
          <p className="text-cream/50 mt-4 max-w-lg mx-auto text-sm leading-relaxed">
            Every style tells a different story. Not sure which suits your
            vision? Try the AI preview to see each one applied to your photo.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {styles.map((style, i) => (
            <motion.div
              key={style.slug}
              initial={{ opacity: 0, y: 28 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.08 * i, ease: [0.22, 1, 0.36, 1] }}
              className="group relative overflow-hidden rounded-2xl bg-canvas-card border border-white/[0.06] hover:border-gold/30 transition-all duration-500"
            >
              {/* Gradient preview area */}
              <div
                className="h-44 relative overflow-hidden transition-transform duration-700 group-hover:scale-[1.03]"
                style={{ background: style.gradient }}
              >
                {/* Paint texture */}
                <div
                  className="absolute inset-0 opacity-25 mix-blend-overlay"
                  style={{
                    backgroundImage:
                      "radial-gradient(ellipse at 25% 75%, rgba(255,255,255,0.4) 0%, transparent 55%), radial-gradient(ellipse at 75% 25%, rgba(0,0,0,0.4) 0%, transparent 55%)",
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-canvas-card/60 to-transparent" />

                {style.tag && (
                  <span className="absolute top-3 right-3 bg-gold text-canvas-dark text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wide">
                    {style.tag}
                  </span>
                )}
              </div>

              {/* Card body */}
              <div className="p-5">
                <h3 className="font-display text-lg font-bold text-cream group-hover:text-gold transition-colors">
                  {style.name}
                </h3>
                <p className="text-cream/45 text-sm mt-0.5">{style.description}</p>
              </div>

              {/* Hover CTA overlay */}
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 bg-black/50 backdrop-blur-[2px] rounded-2xl">
                <Link
                  href={`/preview?style=${style.slug}`}
                  className="bg-gold text-canvas-dark px-6 py-2.5 rounded-full font-semibold text-sm hover:bg-gold-light transition-colors shadow-lg"
                >
                  Preview This Style
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
