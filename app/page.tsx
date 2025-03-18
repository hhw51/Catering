import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { ImageCarousel } from "@/components/ImageCarousel";
import { HowItWorks } from "@/components/HowItWorks";
import { SpecialCatering } from "@/components/SpecialCatering";
import { StatsSection } from "@/components/StatsSection";
import { PlanEventSection } from "@/components/PlanEventSection";
import { PricingSection } from "@/components/PricingSection";
import { CustomerThoughts } from "@/components/CustomerThoughts";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <HeroSection />
      <ImageCarousel />
      <HowItWorks />
      <SpecialCatering />
      <StatsSection />
      <PlanEventSection />
      <PricingSection />
      <CustomerThoughts />
      <Footer />
    </main>
  );
}
