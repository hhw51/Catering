import { Button } from "@/components/ui/button";
import Image from "next/image";

const HeroSection = () => {
  return (
    <section className=" relative bg-cover bg-center h-[70vh] lg:h-[80vh] overflow-hidden" style={{ backgroundImage: "url('/hero-bg.jpg')" }}>
      <div className="absolute inset-0 bg-black opacity-40"></div>
      <div className="container mx-auto px-4 relative z-10 flex flex-col items-center text-center justify-center h-full">
        <h1 className="mt-36 text-5xl sm:text-6xl md:text-7xl font-bold text-white mb-4">
          Welcome to Fozia&apos;s Kitchen
        </h1>
        <h2 className="text-3xl sm:text-4xl font-semibold text-white mb-6">
          Your Catering Partner for Every Occasion
        </h2>
        <p className="text-lg sm:text-xl text-white max-w-2xl mb-6">
          Bringing authentic flavors and unforgettable experiences to your special moments. From intimate gatherings to grand celebrations, we provide catering tailored to your needs.
        </p>
        <Button className="bg-[#9b1c31] hover:bg-[#7a1e2e] text-white px-8 py-3 rounded-full">
          Book Your Event
        </Button>
      </div>
    </section>
  );
};

export default HeroSection;
