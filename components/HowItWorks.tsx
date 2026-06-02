"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Upload, Palette, Sparkles } from "lucide-react";

const steps = [
  {
    icon: Upload,
    number: "01",
    title: "Upload Your Photo",
    description:
      "Share any reference image — a portrait, pet, landscape, home, or memory you want transformed into fine art.",
  },
  {
    icon: Palette,
    number: "02",
    title: "Choose Your Style",
    description:
      "Pick from oil, watercolor, acrylic, charcoal, impressionist, or digital. Not sure? Preview them all before deciding.",
  },
  {
    icon: Sparkles,
    number: "03",
    title: "Preview & Book",
    description:
      "See an AI-generated preview of your painting. Love it? Book your commission and Nicky G brings it to life on canvas.",
  },
];

function Step({
  step,
  index,
  inView,
}: {
  step: (typeof steps)[0];
  index: number;
  inView: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.65, delay: 0.15 + index * 0.18, ease: [0.22, 1, 0.36, 1] }}
      className="relative flex flex-col items-center text-center px-6 py-8"
    >
      {/* Large ghost number */}
      <span className="absolute top-4 font-display text-[96px] font-bold text-gold/[0.07] leading-none select-none pointer-events-none">
        {step.number}
      </span>

      {/* Icon */}
      <div className="relative z-10 w-[72px] h-[72px] bg-canvas-card border border-gold/20 rounded-2xl flex items-center justify-center mb-5 mt-6 shadow-lg shadow-black/30">
        <step.icon className="w-7 h-7 text-gold" strokeWidth={1.8} />
      </div>

      <h3 className="font-display text-xl font-bold text-cream mb-3">{step.title}</h3>
      <p className="text-cream/55 text-sm leading-relaxed max-w-[280px]">
        {step.description}
      </p>
    </motion.div>
  );
}

export default function HowItWorks() {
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
            The Process
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-cream mt-3">
            From Photo to{" "}
            <span className="text-gold">Masterpiece</span>
          </h2>
          <p className="text-cream/50 mt-4 max-w-lg mx-auto text-sm leading-relaxed">
            Three simple steps — from your idea to a beautiful, hand-painted
            commission you'll treasure for life.
          </p>
        </motion.div>

        <div className="relative grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-gold/10">
          {steps.map((step, i) => (
            <Step key={step.number} step={step} index={i} inView={inView} />
          ))}
        </div>
      </div>
    </section>
  );
}
