import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import HowItWorks from "@/components/HowItWorks";
import PaintingStyles from "@/components/PaintingStyles";
import Testimonials from "@/components/Testimonials";
import CTABanner from "@/components/CTABanner";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <HowItWorks />
        <PaintingStyles />
        <Testimonials />
        <CTABanner />
      </main>
      <Footer />
    </>
  );
}
