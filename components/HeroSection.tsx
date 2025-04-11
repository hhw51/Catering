import { Button } from "@/components/ui/button";
import Image from "next/image";

const HeroSection = () => {
  return (
    <section className="lg:mt-36 mt-24 pb-6 bg-white overflow-x-hidden"> {/* fix */}
      <div className="container mx-auto px-4">
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-gray-900 mb-4">
            Welcome to Fozia&apos;s Kitchen
          </h1>
          
          <div className="relative inline-block mb-6"> {/* wrap the heading and SVG */}
            <h2 className="text-3xl md:text-4xl font-semibold text-gray-800">
              Your Catering Partner for Every Occasion
            </h2>
            <svg
              className="absolute right-0 -bottom-2"
              width="80"
              height="24"
              viewBox="0 0 80 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M2 22C2 22 28.7945 2 78 2"
                stroke="#9b1c31"
                strokeWidth="4"
                strokeLinecap="round"
              />
            </svg>
          </div>

          <p className="text-lg text-gray-600 mb-8 max-w-2xl">
            Bringing authentic flavors and unforgettable experiences to your special moments. From intimate gatherings to grand celebrations, we provide catering tailored to your needs.
          </p>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
