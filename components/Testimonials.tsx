"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Sarah M.",
    location: "New York, NY",
    style: "Oil Painting",
    text: "Nicky G turned our family vacation photo into the most stunning oil painting. The AI preview was almost exactly what we got in the final piece — I knew before I ever booked that this was going to be special.",
    initials: "SM",
    color: "#D4A843",
  },
  {
    name: "James K.",
    location: "Los Angeles, CA",
    style: "Watercolor",
    text: "I commissioned a watercolor of our beach house for an anniversary gift. The preview tool made it so easy to visualize — my wife cried when she opened it. Absolutely worth every penny.",
    initials: "JK",
    color: "#4DBCD4",
  },
  {
    name: "Maria L.",
    location: "Chicago, IL",
    style: "Impressionist",
    text: "The impressionist portrait of my daughter is breathtaking. Nicky has an incredible eye for capturing emotion. The whole experience — from the AI preview to the finished canvas — was seamless.",
    initials: "ML",
    color: "#90EE90",
  },
];

function Stars() {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} className="w-4 h-4 text-gold fill-gold" />
      ))}
    </div>
  );
}

export default function Testimonials() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} className="py-24 bg-canvas-surface">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="text-gold text-xs uppercase tracking-[0.18em] font-semibold">
            Reviews
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-cream mt-3">
            What Clients <span className="text-gold">Say</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.55, delay: 0.1 * i, ease: [0.22, 1, 0.36, 1] }}
              className="bg-canvas-card border border-white/[0.06] rounded-2xl p-6 flex flex-col gap-4 hover:border-gold/20 transition-colors"
            >
              <Stars />
              <p className="text-cream/70 text-sm leading-relaxed flex-1">
                &ldquo;{t.text}&rdquo;
              </p>
              <div className="flex items-center gap-3 pt-2 border-t border-white/[0.06]">
                <div
                  className="w-9 h-9 rounded-full flex items-center justify-center text-canvas-dark text-xs font-bold shrink-0"
                  style={{ backgroundColor: t.color }}
                >
                  {t.initials}
                </div>
                <div>
                  <div className="text-cream text-sm font-semibold">{t.name}</div>
                  <div className="text-cream/40 text-xs">
                    {t.location} · {t.style}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
