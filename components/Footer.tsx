import Link from "next/link";
import { Palette, Instagram, Facebook, Mail } from "lucide-react";

const links = [
  { href: "/", label: "Home" },
  { href: "/gallery", label: "Gallery" },
  { href: "/preview", label: "AI Preview" },
  { href: "/contact", label: "Contact" },
];

export default function Footer() {
  return (
    <footer className="bg-canvas-surface border-t border-gold/10 py-14">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">
          {/* Brand */}
          <div>
            <Link href="/" className="flex items-center gap-2.5 mb-3 group">
              <div className="w-8 h-8 bg-gold rounded-lg flex items-center justify-center">
                <Palette className="w-4 h-4 text-canvas-dark" strokeWidth={2.5} />
              </div>
              <span className="font-display text-xl font-bold text-cream group-hover:text-gold transition-colors">
                Nicky<span className="text-gold">G</span>
              </span>
            </Link>
            <p className="text-cream/40 text-sm leading-relaxed max-w-[220px]">
              Custom paintings from your photos. Every commission is a
              one-of-a-kind piece made with care.
            </p>
          </div>

          {/* Nav */}
          <div>
            <h4 className="text-cream/60 text-xs uppercase tracking-[0.15em] font-semibold mb-4">
              Navigation
            </h4>
            <ul className="flex flex-col gap-2.5">
              {links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-cream/50 text-sm hover:text-gold transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact + social */}
          <div>
            <h4 className="text-cream/60 text-xs uppercase tracking-[0.15em] font-semibold mb-4">
              Connect
            </h4>
            <div className="flex flex-col gap-3">
              <a
                href="mailto:nick@nickygpainting.com"
                className="flex items-center gap-2 text-cream/50 text-sm hover:text-gold transition-colors"
              >
                <Mail className="w-4 h-4" />
                nick@nickygpainting.com
              </a>
              <div className="flex gap-3 mt-1">
                <a
                  href="#"
                  className="w-8 h-8 bg-canvas-card border border-white/[0.07] rounded-lg flex items-center justify-center text-cream/50 hover:text-gold hover:border-gold/30 transition-all"
                  aria-label="Instagram"
                >
                  <Instagram className="w-4 h-4" />
                </a>
                <a
                  href="#"
                  className="w-8 h-8 bg-canvas-card border border-white/[0.07] rounded-lg flex items-center justify-center text-cream/50 hover:text-gold hover:border-gold/30 transition-all"
                  aria-label="Facebook"
                >
                  <Facebook className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-white/[0.06] pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-cream/30 text-xs">
            © {new Date().getFullYear()} Nicky G Art Studio. All rights reserved.
          </p>
          <p className="text-cream/20 text-xs">Custom paintings, painted with love.</p>
        </div>
      </div>
    </footer>
  );
}
