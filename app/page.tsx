import  Navbar  from "@/components/Navbar";
import  HeroSection  from "@/components/HeroSection";
import  ImageCarousel  from "@/components/ImageCarousel";
import  HowItWorks  from "@/components/HowItWorks";
import  SpecialCatering  from "@/components/SpecialCatering";
import  StatsSection  from "@/components/StatsSection";
import  PlanEventSection  from "@/components/PlanEventSection";
import  PricingSection  from "@/components/PricingSection";
import  CustomerThoughts  from "@/components/CustomerThoughts";

export default function Home() {
  return (
    <main className="min-h-screen">
      <HeroSection />
      {/* <ImageCarousel /> */}
      <SpecialCatering />
      <HowItWorks />
      <StatsSection />
      <PlanEventSection />
      {/* <PricingSection /> */}
      <CustomerThoughts />
      
    </main>
  );
}
