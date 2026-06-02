"use client";
import { useState, useRef, useCallback, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Upload, Sparkles, Download, RefreshCw, X, CheckCircle } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

const STYLES = [
  { slug: "oil", label: "Oil Painting", description: "Rich & textured" },
  { slug: "watercolor", label: "Watercolor", description: "Soft & dreamy" },
  { slug: "acrylic", label: "Acrylic", description: "Bold & vibrant" },
  { slug: "charcoal", label: "Charcoal", description: "Raw & dramatic" },
  { slug: "impressionist", label: "Impressionist", description: "Loose & luminous" },
  { slug: "digital", label: "Digital Art", description: "Clean & modern" },
];

const LOADING_MSGS = [
  "Mixing colors on the palette…",
  "Sketching the composition…",
  "Applying base layers…",
  "Building brushstrokes…",
  "Adding depth and shadows…",
  "Blending highlights…",
  "Putting on finishing touches…",
  "Almost ready…",
];

function resizeImageToBase64(file: File, maxPx = 1024): Promise<string> {
  return new Promise((resolve, reject) => {
    const img = new window.Image();
    const url = URL.createObjectURL(file);
    img.onload = () => {
      URL.revokeObjectURL(url);
      const scale = Math.min(1, maxPx / Math.max(img.width, img.height));
      const w = Math.round(img.width * scale);
      const h = Math.round(img.height * scale);
      const canvas = document.createElement("canvas");
      canvas.width = w;
      canvas.height = h;
      canvas.getContext("2d")!.drawImage(img, 0, 0, w, h);
      resolve(canvas.toDataURL("image/jpeg", 0.88));
    };
    img.onerror = reject;
    img.src = url;
  });
}

export default function PreviewTool({ initialStyle }: { initialStyle?: string }) {
  const [file, setFile] = useState<File | null>(null);
  const [previewSrc, setPreviewSrc] = useState<string | null>(null);
  const [style, setStyle] = useState(initialStyle ?? "oil");
  const [result, setResult] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [loadingMsg, setLoadingMsg] = useState(LOADING_MSGS[0]);
  const [error, setError] = useState<string | null>(null);
  const [dragging, setDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const msgIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const handleFile = async (f: File) => {
    if (!f.type.startsWith("image/")) return;
    setFile(f);
    setResult(null);
    setError(null);
    const src = URL.createObjectURL(f);
    setPreviewSrc(src);
  };

  const onDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setDragging(false);
    const f = e.dataTransfer.files[0];
    if (f) handleFile(f);
  }, []);

  const startMsgRotation = () => {
    let i = 0;
    msgIntervalRef.current = setInterval(() => {
      i = (i + 1) % LOADING_MSGS.length;
      setLoadingMsg(LOADING_MSGS[i]);
    }, 3500);
  };

  const stopMsgRotation = () => {
    if (msgIntervalRef.current) clearInterval(msgIntervalRef.current);
  };

  useEffect(() => () => stopMsgRotation(), []);

  const generate = async () => {
    if (!file) return;
    setLoading(true);
    setResult(null);
    setError(null);
    setLoadingMsg(LOADING_MSGS[0]);
    startMsgRotation();

    try {
      const base64 = await resizeImageToBase64(file);
      const res = await fetch("/api/preview", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ image: base64, style }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Generation failed");
      setResult(data.imageUrl);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
      stopMsgRotation();
    }
  };

  const reset = () => {
    setFile(null);
    setPreviewSrc(null);
    setResult(null);
    setError(null);
  };

  return (
    <div className="max-w-5xl mx-auto px-6 py-10">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Left column — upload + style */}
        <div className="flex flex-col gap-6">
          {/* Upload zone */}
          <div>
            <h2 className="font-display text-xl font-bold text-cream mb-3">
              1. Upload Your Photo
            </h2>
            {previewSrc ? (
              <div className="relative rounded-2xl overflow-hidden border border-gold/20 aspect-square">
                <img
                  src={previewSrc}
                  alt="Uploaded reference"
                  className="w-full h-full object-cover"
                />
                <button
                  onClick={reset}
                  className="absolute top-3 right-3 bg-black/60 backdrop-blur-sm text-white w-8 h-8 rounded-full flex items-center justify-center hover:bg-black/80 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
                <div className="absolute bottom-3 left-3 bg-black/60 backdrop-blur-sm text-cream text-xs px-3 py-1 rounded-full">
                  {file?.name}
                </div>
              </div>
            ) : (
              <div
                onClick={() => inputRef.current?.click()}
                onDrop={onDrop}
                onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
                onDragLeave={() => setDragging(false)}
                className={`relative border-2 border-dashed rounded-2xl aspect-square flex flex-col items-center justify-center cursor-pointer transition-all ${
                  dragging
                    ? "border-gold bg-gold/5 scale-[1.01]"
                    : "border-white/15 hover:border-gold/40 hover:bg-white/[0.02]"
                }`}
              >
                <div className="w-14 h-14 bg-canvas-card border border-gold/20 rounded-2xl flex items-center justify-center mb-4">
                  <Upload className="w-6 h-6 text-gold" strokeWidth={1.8} />
                </div>
                <p className="text-cream/70 text-sm font-medium">
                  Drop your photo here
                </p>
                <p className="text-cream/35 text-xs mt-1">or click to browse</p>
                <p className="text-cream/25 text-[10px] mt-4 uppercase tracking-wide">
                  JPG, PNG, WEBP — max 10 MB
                </p>
              </div>
            )}
            <input
              ref={inputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => { const f = e.target.files?.[0]; if (f) handleFile(f); }}
            />
          </div>

          {/* Style selector */}
          <div>
            <h2 className="font-display text-xl font-bold text-cream mb-3">
              2. Choose a Style
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {STYLES.map((s) => (
                <button
                  key={s.slug}
                  onClick={() => setStyle(s.slug)}
                  className={`text-left p-3 rounded-xl border transition-all ${
                    style === s.slug
                      ? "border-gold bg-gold/10 text-gold"
                      : "border-white/[0.08] bg-canvas-card text-cream/60 hover:border-gold/30 hover:text-cream"
                  }`}
                >
                  <div className="flex items-center gap-1.5 mb-0.5">
                    {style === s.slug && (
                      <CheckCircle className="w-3.5 h-3.5 text-gold shrink-0" />
                    )}
                    <span className="text-sm font-semibold">{s.label}</span>
                  </div>
                  <span className="text-xs opacity-60">{s.description}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Generate button */}
          <button
            onClick={generate}
            disabled={!file || loading}
            className="w-full bg-gold text-canvas-dark py-4 rounded-full font-semibold text-base hover:bg-gold-light transition-all hover:scale-[1.02] active:scale-100 disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:scale-100 shadow-xl shadow-gold/20 flex items-center justify-center gap-2"
          >
            <Sparkles className="w-5 h-5" />
            {loading ? "Generating…" : "Generate AI Preview"}
          </button>
        </div>

        {/* Right column — result */}
        <div className="flex flex-col gap-4">
          <h2 className="font-display text-xl font-bold text-cream">
            3. Your AI Preview
          </h2>

          <AnimatePresence mode="wait">
            {loading && (
              <motion.div
                key="loading"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex-1 min-h-[360px] bg-canvas-card border border-white/[0.06] rounded-2xl flex flex-col items-center justify-center gap-6 p-8"
              >
                {/* Spinning palette rings */}
                <div className="relative w-20 h-20">
                  <div className="absolute inset-0 rounded-full border-2 border-gold/20 animate-spin-slow" />
                  <div className="absolute inset-2 rounded-full border-2 border-gold/40 animate-[spin_4s_linear_infinite_reverse]" />
                  <div className="absolute inset-4 rounded-full bg-gold/10 flex items-center justify-center">
                    <Sparkles className="w-5 h-5 text-gold animate-pulse-slow" />
                  </div>
                </div>
                <div className="text-center">
                  <AnimatePresence mode="wait">
                    <motion.p
                      key={loadingMsg}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.4 }}
                      className="text-cream/70 text-sm"
                    >
                      {loadingMsg}
                    </motion.p>
                  </AnimatePresence>
                  <p className="text-cream/30 text-xs mt-2">
                    This usually takes 20–60 seconds
                  </p>
                </div>
              </motion.div>
            )}

            {result && !loading && (
              <motion.div
                key="result"
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="flex-1 flex flex-col gap-4"
              >
                <div className="relative rounded-2xl overflow-hidden border border-gold/25 aspect-square paint-glow">
                  <Image
                    src={result}
                    alt="AI painting preview"
                    fill
                    className="object-cover"
                    unoptimized
                  />
                  <div className="absolute top-3 left-3 bg-gold text-canvas-dark text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">
                    {STYLES.find((s) => s.slug === style)?.label}
                  </div>
                </div>

                <div className="flex gap-3">
                  <a
                    href={result}
                    download="nicky-g-preview.jpg"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 border border-white/15 text-cream/70 py-3 rounded-full text-sm font-semibold hover:border-gold/30 hover:text-gold transition-all"
                  >
                    <Download className="w-4 h-4" />
                    Save Preview
                  </a>
                  <button
                    onClick={generate}
                    className="flex-1 flex items-center justify-center gap-2 border border-white/15 text-cream/70 py-3 rounded-full text-sm font-semibold hover:border-gold/30 hover:text-gold transition-all"
                  >
                    <RefreshCw className="w-4 h-4" />
                    Regenerate
                  </button>
                </div>

                <Link
                  href="/contact"
                  className="w-full text-center bg-gold text-canvas-dark py-4 rounded-full font-semibold text-base hover:bg-gold-light transition-all hover:scale-[1.02] shadow-xl shadow-gold/20"
                >
                  Book This Painting →
                </Link>
              </motion.div>
            )}

            {error && !loading && (
              <motion.div
                key="error"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex-1 min-h-[360px] bg-rust/10 border border-rust/30 rounded-2xl flex flex-col items-center justify-center gap-3 p-8 text-center"
              >
                <p className="text-rust text-sm font-semibold">{error}</p>
                <p className="text-cream/40 text-xs max-w-xs">
                  Make sure your <code className="text-gold">REPLICATE_API_TOKEN</code> is set in{" "}
                  <code className="text-gold">.env.local</code>.
                </p>
              </motion.div>
            )}

            {!file && !loading && !result && !error && (
              <motion.div
                key="empty"
                className="flex-1 min-h-[360px] bg-canvas-card border border-white/[0.06] rounded-2xl flex flex-col items-center justify-center gap-3 p-8 text-center"
              >
                <div className="w-14 h-14 bg-canvas-surface border border-gold/15 rounded-2xl flex items-center justify-center mb-2">
                  <Sparkles className="w-6 h-6 text-gold/40" strokeWidth={1.5} />
                </div>
                <p className="text-cream/40 text-sm">
                  Upload a photo and click Generate to see your AI painting preview.
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
