"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Brush } from "lucide-react";

export default function CTABanner() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} className="py-24 bg-canvas-dark overflow-hidden">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="relative rounded-3xl bg-canvas-card border border-gold/15 p-12 md:p-20 text-center overflow-hidden"
        >
          {/* Background accent */}
          <div
            className="absolute inset-0 opacity-10"
            style={{
              background:
                "radial-gradient(ellipse at 50% 100%, #D4A843 0%, transparent 65%)",
            }}
          />

          <div className="relative z-10">
            <div className="w-14 h-14 bg-gold/10 border border-gold/25 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <Brush className="w-6 h-6 text-gold" strokeWidth={1.8} />
            </div>

            <h2 className="font-display text-4xl md:text-6xl font-bold text-cream mb-4 leading-tight">
              Ready to See Your
              <br />
              <span className="text-gold">Masterpiece?</span>
            </h2>
            <p className="text-cream/50 text-base md:text-lg max-w-xl mx-auto mb-10">
              Upload your photo, pick a style, and get an AI preview in under a
              minute. Booking is just one click away.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/preview"
                className="group inline-flex items-center justify-center gap-2 bg-gold text-canvas-dark px-8 py-4 rounded-full font-semibold text-base hover:bg-gold-light transition-all hover:scale-105 shadow-xl shadow-gold/25"
              >
                Try the AI Preview
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center border border-cream/15 text-cream/70 px-8 py-4 rounded-full font-semibold text-base hover:border-gold/40 hover:text-gold transition-all"
              >
                Book Directly
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
