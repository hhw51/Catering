import { Button } from "@/components/ui/button";
import Image from "next/image";

const HeroSection = () => {
  return (
    <section className="lg:mt-36 mt-24 pb-6 bg-white">
      <div className="container mx-auto px-4">
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto">
          <h1 className="text-5xl  md:text-6xl font-bold text-gray-900 mb-6">
            Your Favorite Food
            <br />
            <span className="relative">
              Delivered Hot & Fresh
              <svg
                className="absolute -right-12 -bottom-2"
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
            </span>
          </h1>
          <p className="text-lg text-gray-600 mb-8 max-w-2xl">
            Best food catering service in your town. We are ready to serve your desire. The ultimate destination for all your healthy food delivery needs.
          </p>
          
        </div>
      </div>
    </section>
  );
};
export  default HeroSection;