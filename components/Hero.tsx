"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Sparkles, Star } from "lucide-react";

const headline = ["Your", "Vision,", "Painted", "to", "Life."];

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-canvas-dark">
      {/* Paint-blob background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none select-none">
        <div
          className="blob-1 absolute w-[700px] h-[700px] rounded-full opacity-[0.18]"
          style={{
            background: "radial-gradient(circle at center, #D4A843 0%, transparent 68%)",
            top: "-15%",
            left: "-8%",
          }}
        />
        <div
          className="blob-2 absolute w-[550px] h-[550px] rounded-full opacity-[0.14]"
          style={{
            background: "radial-gradient(circle at center, #C4501F 0%, transparent 68%)",
            bottom: "-5%",
            right: "-6%",
          }}
        />
        <div
          className="blob-3 absolute w-[350px] h-[350px] rounded-full opacity-[0.10]"
          style={{
            background: "radial-gradient(circle at center, #D4A843 0%, transparent 68%)",
            top: "45%",
            right: "22%",
          }}
        />
        {/* Grid overlay */}
        <div
          className="absolute inset-0 opacity-[0.025]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(212,168,67,1) 1px, transparent 1px), linear-gradient(90deg, rgba(212,168,67,1) 1px, transparent 1px)",
            backgroundSize: "90px 90px",
          }}
        />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 text-center pt-20">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="inline-flex items-center gap-2 bg-gold/10 border border-gold/25 text-gold px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-widest mb-10"
        >
          <Sparkles className="w-3.5 h-3.5" />
          AI-Powered Painting Previews
        </motion.div>

        {/* Headline */}
        <h1 className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-cream leading-[1.05] tracking-tight mb-7">
          {headline.map((word, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, y: 56 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.65,
                delay: 0.2 + i * 0.09,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={`inline-block mr-[0.25em] ${word === "Life." ? "text-gold" : ""}`}
            >
              {word}
            </motion.span>
          ))}
        </h1>

        {/* Sub */}
        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.75 }}
          className="text-cream/55 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed mb-10"
        >
          Upload your reference photo, choose a painting style, and see an AI
          preview of your custom masterpiece — before you ever book.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.9 }}
          className="flex flex-col sm:flex-row gap-4 justify-center mb-20"
        >
          <Link
            href="/preview"
            className="group inline-flex items-center justify-center gap-2 bg-gold text-canvas-dark px-8 py-4 rounded-full font-semibold text-base hover:bg-gold-light transition-all hover:scale-105 shadow-xl shadow-gold/20"
          >
            Try AI Preview
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
          <Link
            href="/gallery"
            className="inline-flex items-center justify-center gap-2 border border-cream/15 text-cream/70 px-8 py-4 rounded-full font-semibold text-base hover:border-gold/40 hover:text-gold transition-all"
          >
            View Portfolio
          </Link>
        </motion.div>

        {/* Social proof */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 1.1 }}
          className="flex flex-wrap justify-center gap-10"
        >
          {[
            { value: "500+", label: "Commissions Completed" },
            { value: "5.0", label: "Average Rating", icon: true },
            { value: "6", label: "Painting Styles" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="flex items-center justify-center gap-1">
                <span className="font-display text-3xl font-bold text-gold">{stat.value}</span>
                {stat.icon && <Star className="w-5 h-5 text-gold fill-gold" />}
              </div>
              <div className="text-cream/40 text-xs uppercase tracking-wide mt-1">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 pointer-events-none"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
      >
        <span className="text-cream/25 text-[10px] uppercase tracking-[0.2em]">Scroll</span>
        <motion.div
          className="w-px h-10 bg-gradient-to-b from-gold/40 to-transparent"
          animate={{ scaleY: [0, 1, 0], opacity: [0, 1, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          style={{ transformOrigin: "top" }}
        />
      </motion.div>
    </section>
  );
}
