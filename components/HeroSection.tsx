import { Button } from "@/components/ui/button";
import Image from "next/image";

export const HeroSection = () => {
  return (
    <section className="pt-32 pb-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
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
            Best food catering service in your town. We are ready to serve your desire. The
            ultimate destination for all your healthy food delivery needs.
          </p>
          <div className="flex gap-4">
            <Button size="lg" className="bg-[#9b1c31] hover:bg-[#7a1324] text-white px-8">
              Order Now
            </Button>
            <Button size="lg" variant="outline" className="px-8">
              See the menu
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};
