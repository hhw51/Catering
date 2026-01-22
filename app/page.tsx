import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import ServicesSection from "@/components/ServicesSection";
import CustomerThoughts from "@/components/CustomerThoughts";
import ContactSection from "@/components/ContactSection";
import HygieneBadge from "@/components/HygieneBadge";

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50">
      <HeroSection />
      <HygieneBadge />
      <ServicesSection />
      <CustomerThoughts />
      <ContactSection />
    </main>
  );
}
