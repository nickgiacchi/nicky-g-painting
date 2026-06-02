"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Palette } from "lucide-react";

const links = [
  { href: "/", label: "Home" },
  { href: "/gallery", label: "Gallery" },
  { href: "/preview", label: "AI Preview" },
  { href: "/contact", label: "Contact" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.33, 1, 0.68, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-canvas-dark/90 backdrop-blur-xl border-b border-gold/10 shadow-lg shadow-black/30"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="w-8 h-8 bg-gold rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
            <Palette className="w-4 h-4 text-canvas-dark" strokeWidth={2.5} />
          </div>
          <span className="font-display text-xl font-bold text-cream group-hover:text-gold transition-colors">
            Nicky<span className="text-gold">G</span>
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-7">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`relative text-sm font-medium transition-colors group ${
                pathname === link.href ? "text-gold" : "text-cream/60 hover:text-cream"
              }`}
            >
              {link.label}
              <span
                className={`absolute -bottom-0.5 left-0 h-px bg-gold transition-all ${
                  pathname === link.href ? "w-full" : "w-0 group-hover:w-full"
                }`}
              />
            </Link>
          ))}
          <Link
            href="/preview"
            className="bg-gold text-canvas-dark px-5 py-2 rounded-full text-sm font-semibold hover:bg-gold-light transition-all hover:shadow-md hover:shadow-gold/25 active:scale-95"
          >
            Try AI Preview
          </Link>
        </nav>

        {/* Mobile button */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden text-cream/70 hover:text-cream transition-colors"
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden overflow-hidden bg-canvas-dark/95 backdrop-blur-xl border-t border-gold/10"
          >
            <div className="px-6 py-5 flex flex-col gap-3">
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`py-2 text-base transition-colors ${
                    pathname === link.href ? "text-gold" : "text-cream/60 hover:text-cream"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="/preview"
                onClick={() => setMobileOpen(false)}
                className="mt-2 bg-gold text-canvas-dark py-3 rounded-full font-semibold text-center text-sm"
              >
                Try AI Preview
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
