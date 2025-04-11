import { Button } from "@/components/ui/button";
import Image from "next/image";

const HeroSection = () => {
  return (
    <section className="relative bg-cover bg-center h-[70vh] lg:h-[80vh] overflow-hidden" style={{ backgroundImage: "url('/hero-bg.jpg')" }}>
      <div className="absolute inset-0 bg-black opacity-40"></div>
      <div className="container mx-auto px-4 relative z-10 flex flex-col items-center text-center justify-center h-full">
        <h1 className="mt-24 text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-4 leading-tight sm:leading-snug md:leading-normal">
          Welcome to Fozia&apos;s Kitchen
        </h1>
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold text-white mb-6">
          Your Catering Partner for Every Occasion
        </h2>
        <p className="text-base sm:text-lg text-white max-w-3xl mb-6 mx-4 sm:mx-8">
          Bringing authentic flavors and unforgettable experiences to your special moments. From intimate gatherings to grand celebrations, we provide catering tailored to your needs.
        </p>
        <Button className="bg-[#9b1c31] hover:bg-[#7a1e2e] text-white px-8 py-3 mb-8 rounded-full">
          Book Your Event
        </Button>
      </div>
    </section>
  );
};

export default HeroSection;
