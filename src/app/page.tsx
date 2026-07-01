import HeroSection from "@/components/HeroSection";
import ServicesSection from "@/components/ServicesSection";
import GalleryStrip from "@/components/GalleryStrip";
import CtaBand from "@/components/CtaBand";
import PortfolioGrid from "@/components/PortfolioGrid";
import ProcessSection from "@/components/ProcessSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import BeforeAfterSection from "@/components/BeforeAfterSection";
import ContactSection from "@/components/ContactSection";

export default function Home() {
  return (
    <main>
      <HeroSection />
      <ServicesSection />
      <GalleryStrip />
      <CtaBand />
      <PortfolioGrid />
      <ProcessSection />
      <TestimonialsSection />
      <BeforeAfterSection />
      <ContactSection />
    </main>
  );
}
