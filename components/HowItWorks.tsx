import { Button } from "@/components/ui/button";
import { Star } from "lucide-react";

export const HowItWorks = () => {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-2 text-[#9b1c31]">How it works</h2>
          <p className="text-gray-600">
            This lesson provides a basic framework for conducting a recipe demonstration
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {[ 
            { number: "01", title: "Fresh & Nutritious", description: "Offers fresh foods and calculate calories, portion size." },
            { number: "02", title: "Pick Meals", description: "Offers fresh foods and calculate calories, portion size." },
            { number: "03", title: "Place A Order", description: "Offers fresh foods and calculate calories, portion size." },
            { number: "04", title: "Fast Delivery", description: "Offers fresh foods and calculate calories, portion size." }
          ].map((item, index) => (
            <div key={index} className="bg-[#9b1c31] bg-opacity-20 rounded-2xl p-6 relative hover:shadow-lg hover:bg-[#7a1324] hover:text-white">
              <div className="absolute top-4 left-4 bg-black text-white text-sm font-medium rounded-full w-6 h-6 flex items-center justify-center">
                {item.number}
              </div>
              <h3 className="text-xl font-semibold mb-3 mt-6 ">{item.title}</h3>
              <p className="">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
