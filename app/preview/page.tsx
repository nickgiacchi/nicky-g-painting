import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import PreviewTool from "@/components/PreviewTool";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "AI Painting Preview | Nicky G",
  description:
    "Upload your photo, choose a painting style, and see an AI preview of your custom painting before you book.",
};

export default async function PreviewPage({
  searchParams,
}: {
  searchParams: Promise<{ style?: string }>;
}) {
  const { style } = await searchParams;

  return (
    <>
      <Nav />
      <main className="min-h-screen bg-canvas-dark pt-20">
        <div className="max-w-5xl mx-auto px-6 pt-10 pb-4 text-center">
          <span className="text-gold text-xs uppercase tracking-[0.18em] font-semibold">
            AI Preview Tool
          </span>
          <h1 className="font-display text-4xl md:text-5xl font-bold text-cream mt-3">
            See Your Painting{" "}
            <span className="text-gold">Before You Book</span>
          </h1>
          <p className="text-cream/50 mt-4 max-w-lg mx-auto text-sm leading-relaxed">
            Upload a reference photo, pick your style, and our AI will generate
            a realistic preview of your finished painting.
          </p>
        </div>
        <PreviewTool initialStyle={style} />
      </main>
      <Footer />
    </>
  );
}
