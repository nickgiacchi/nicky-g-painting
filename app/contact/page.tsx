"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { Mail, Instagram, Facebook, CheckCircle, Palette } from "lucide-react";

const STYLES = [
  "Oil Painting",
  "Watercolor",
  "Acrylic",
  "Charcoal Sketch",
  "Impressionist",
  "Digital Art",
  "Not Sure Yet",
];

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    style: "",
    size: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In production, wire to an email/form service (Resend, Formspree, etc.)
    setSubmitted(true);
  };

  const set = (key: keyof typeof form) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => setForm((prev) => ({ ...prev, [key]: e.target.value }));

  const inputCls =
    "w-full bg-canvas-card border border-white/[0.08] rounded-xl px-4 py-3 text-cream text-sm placeholder-cream/25 focus:outline-none focus:border-gold/50 transition-colors";

  return (
    <>
      <Nav />
      <main className="min-h-screen bg-canvas-dark pt-20">
        <div className="max-w-6xl mx-auto px-6 py-12">
          <div className="text-center mb-12">
            <span className="text-gold text-xs uppercase tracking-[0.18em] font-semibold">
              Get in Touch
            </span>
            <h1 className="font-display text-4xl md:text-5xl font-bold text-cream mt-3">
              Book a <span className="text-gold">Commission</span>
            </h1>
            <p className="text-cream/50 mt-4 max-w-md mx-auto text-sm">
              Tell Nicky G about your vision. Turnaround is typically 2–4 weeks
              depending on size and complexity.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
            {/* Form */}
            <div className="lg:col-span-3">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-canvas-card border border-gold/20 rounded-2xl p-12 text-center paint-glow"
                >
                  <CheckCircle className="w-12 h-12 text-gold mx-auto mb-4" />
                  <h2 className="font-display text-2xl font-bold text-cream mb-2">
                    Message Sent!
                  </h2>
                  <p className="text-cream/55 text-sm">
                    Thanks for reaching out, {form.name.split(" ")[0]}. Nicky G
                    will get back to you within 24–48 hours to discuss your
                    commission.
                  </p>
                </motion.div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="bg-canvas-card border border-white/[0.06] rounded-2xl p-8 flex flex-col gap-4"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-cream/50 text-xs uppercase tracking-wide mb-1.5">
                        Full Name *
                      </label>
                      <input
                        required
                        value={form.name}
                        onChange={set("name")}
                        placeholder="Your name"
                        className={inputCls}
                      />
                    </div>
                    <div>
                      <label className="block text-cream/50 text-xs uppercase tracking-wide mb-1.5">
                        Email *
                      </label>
                      <input
                        required
                        type="email"
                        value={form.email}
                        onChange={set("email")}
                        placeholder="you@example.com"
                        className={inputCls}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-cream/50 text-xs uppercase tracking-wide mb-1.5">
                        Phone (optional)
                      </label>
                      <input
                        type="tel"
                        value={form.phone}
                        onChange={set("phone")}
                        placeholder="(555) 000-0000"
                        className={inputCls}
                      />
                    </div>
                    <div>
                      <label className="block text-cream/50 text-xs uppercase tracking-wide mb-1.5">
                        Painting Style *
                      </label>
                      <select
                        required
                        value={form.style}
                        onChange={set("style")}
                        className={inputCls}
                      >
                        <option value="" disabled>
                          Select a style
                        </option>
                        {STYLES.map((s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-cream/50 text-xs uppercase tracking-wide mb-1.5">
                      Desired Size
                    </label>
                    <input
                      value={form.size}
                      onChange={set("size")}
                      placeholder='e.g. 24×36" or "large canvas"'
                      className={inputCls}
                    />
                  </div>

                  <div>
                    <label className="block text-cream/50 text-xs uppercase tracking-wide mb-1.5">
                      Tell Me About Your Vision *
                    </label>
                    <textarea
                      required
                      rows={5}
                      value={form.message}
                      onChange={set("message")}
                      placeholder="Describe what you'd like painted — the subject, mood, any reference images, timeline, or anything else that matters to you."
                      className={`${inputCls} resize-none`}
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-gold text-canvas-dark py-4 rounded-full font-semibold text-base hover:bg-gold-light transition-all hover:scale-[1.01] shadow-xl shadow-gold/20 mt-1"
                  >
                    Send Message
                  </button>
                </form>
              )}
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-2 flex flex-col gap-5">
              <div className="bg-canvas-card border border-white/[0.06] rounded-2xl p-6">
                <div className="w-10 h-10 bg-gold/10 border border-gold/20 rounded-xl flex items-center justify-center mb-4">
                  <Palette className="w-5 h-5 text-gold" strokeWidth={1.8} />
                </div>
                <h3 className="font-display text-lg font-bold text-cream mb-3">
                  Commission Info
                </h3>
                <ul className="flex flex-col gap-2.5 text-sm text-cream/60">
                  {[
                    "Turnaround: 2–4 weeks",
                    "50% deposit to begin",
                    "Progress photos included",
                    "Shipped flat or rolled",
                    "Satisfaction guaranteed",
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-gold shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-canvas-card border border-white/[0.06] rounded-2xl p-6">
                <h3 className="font-display text-base font-bold text-cream mb-4">
                  Other Ways to Reach Me
                </h3>
                <div className="flex flex-col gap-3">
                  <a
                    href="mailto:nick@nickygpainting.com"
                    className="flex items-center gap-3 text-cream/60 hover:text-gold transition-colors text-sm"
                  >
                    <Mail className="w-4 h-4 shrink-0" />
                    nick@nickygpainting.com
                  </a>
                  <a
                    href="#"
                    className="flex items-center gap-3 text-cream/60 hover:text-gold transition-colors text-sm"
                  >
                    <Instagram className="w-4 h-4 shrink-0" />
                    @nickygpainting
                  </a>
                  <a
                    href="#"
                    className="flex items-center gap-3 text-cream/60 hover:text-gold transition-colors text-sm"
                  >
                    <Facebook className="w-4 h-4 shrink-0" />
                    Nicky G Art Studio
                  </a>
                </div>
              </div>

              <div className="bg-gold/5 border border-gold/20 rounded-2xl p-5 text-center">
                <p className="text-cream/60 text-sm leading-relaxed">
                  Not sure what you want?{" "}
                  <a href="/preview" className="text-gold font-semibold hover:underline">
                    Try the AI preview
                  </a>{" "}
                  first to see different styles on your photo.
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
