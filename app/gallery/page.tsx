"use client";
import { useState } from "react";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Link from "next/link";

const FILTERS = ["All", "Oil", "Watercolor", "Acrylic", "Charcoal", "Impressionist"];

const WORKS = [
  {
    title: "Golden Hour Portrait",
    style: "Oil",
    size: "24×30\"",
    gradient: "linear-gradient(135deg, #7B3A1A 0%, #C47A35 45%, #E8A830 100%)",
    span: "col-span-1 row-span-2",
  },
  {
    title: "Mountain Serenity",
    style: "Watercolor",
    size: "18×24\"",
    gradient: "linear-gradient(135deg, #0D3B6E 0%, #1A6B9A 50%, #A8D8EA 100%)",
    span: "col-span-1",
  },
  {
    title: "City at Dusk",
    style: "Acrylic",
    size: "30×40\"",
    gradient: "linear-gradient(135deg, #2D0A4E 0%, #8B2FC9 50%, #FF7B54 100%)",
    span: "col-span-1",
  },
  {
    title: "The Old Oak",
    style: "Charcoal",
    size: "16×20\"",
    gradient: "linear-gradient(135deg, #1A1A1A 0%, #4A4A4A 50%, #888 100%)",
    span: "col-span-1",
  },
  {
    title: "Sunflower Field",
    style: "Impressionist",
    size: "20×20\"",
    gradient: "linear-gradient(135deg, #1B4D3E 0%, #4A9A6F 50%, #F4D03F 100%)",
    span: "col-span-1",
  },
  {
    title: "Harbor at Dawn",
    style: "Oil",
    size: "24×36\"",
    gradient: "linear-gradient(135deg, #1A0A3E 0%, #C47A35 50%, #E8A830 100%)",
    span: "col-span-1",
  },
  {
    title: "Rose Garden",
    style: "Watercolor",
    size: "12×16\"",
    gradient: "linear-gradient(135deg, #4A0A2A 0%, #C0315A 50%, #FFB6C1 100%)",
    span: "col-span-1 row-span-2",
  },
  {
    title: "Abstract Joy",
    style: "Acrylic",
    size: "24×24\"",
    gradient: "linear-gradient(135deg, #0D2B5E 0%, #C0315A 50%, #F4D03F 100%)",
    span: "col-span-1",
  },
  {
    title: "Winter Forest",
    style: "Charcoal",
    size: "18×24\"",
    gradient: "linear-gradient(135deg, #0D1A2E 0%, #2E4A6E 50%, #8EB4D4 100%)",
    span: "col-span-1",
  },
];

function GalleryCard({ work }: { work: (typeof WORKS)[0] }) {
  return (
    <div
      className={`gallery-card ${work.span} group relative rounded-2xl overflow-hidden border border-white/[0.06] hover:border-gold/25 transition-all cursor-pointer`}
      style={{ minHeight: 220 }}
    >
      <div
        className="absolute inset-0 transition-transform duration-700 group-hover:scale-105"
        style={{ background: work.gradient }}
      />
      <div
        className="absolute inset-0 opacity-20 mix-blend-overlay"
        style={{
          backgroundImage:
            "radial-gradient(ellipse at 30% 70%, rgba(255,255,255,0.5) 0%, transparent 55%)",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

      {/* Info */}
      <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-2 group-hover:translate-y-0 transition-transform">
        <div className="text-gold text-[10px] uppercase tracking-widest font-semibold mb-0.5">
          {work.style} · {work.size}
        </div>
        <div className="font-display text-base font-bold text-cream">{work.title}</div>
      </div>

      {/* Hover overlay */}
      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <Link
          href="/contact"
          className="bg-gold text-canvas-dark px-5 py-2 rounded-full text-sm font-semibold hover:bg-gold-light transition-colors shadow-lg"
          onClick={(e) => e.stopPropagation()}
        >
          Commission Similar
        </Link>
      </div>
    </div>
  );
}

export default function GalleryPage() {
  const [activeFilter, setActiveFilter] = useState("All");

  const filtered = WORKS.filter(
    (w) => activeFilter === "All" || w.style === activeFilter
  );

  return (
    <>
      <Nav />
      <main className="min-h-screen bg-canvas-dark pt-20">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center pt-12 pb-10">
            <span className="text-gold text-xs uppercase tracking-[0.18em] font-semibold">
              Portfolio
            </span>
            <h1 className="font-display text-4xl md:text-5xl font-bold text-cream mt-3">
              The <span className="text-gold">Gallery</span>
            </h1>
            <p className="text-cream/50 mt-4 max-w-md mx-auto text-sm">
              A selection of commissioned works across styles. Every piece is
              unique and painted by hand.
            </p>
          </div>

          {/* Filters */}
          <div className="flex flex-wrap justify-center gap-2 mb-10">
            {FILTERS.map((f) => (
              <button
                key={f}
                onClick={() => setActiveFilter(f)}
                className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
                  activeFilter === f
                    ? "bg-gold text-canvas-dark"
                    : "bg-canvas-card border border-white/[0.08] text-cream/60 hover:text-cream hover:border-gold/25"
                }`}
              >
                {f}
              </button>
            ))}
          </div>

          {/* Masonry grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 pb-20 auto-rows-[220px]">
            {filtered.map((work, i) => (
              <GalleryCard key={work.title} work={work} />
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
