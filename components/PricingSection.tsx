import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";

const PricingSection = () => {
  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-12">Pricing</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {[ 
            {
              title: "Weekly",
              price: "2000/Week",
              features: ["Fresh ingredients daily", "Menu customization", "Free delivery"],
            },
            {
              title: "Monthly",
              price: "6000/Month",
              features: ["All weekly features", "Priority support", "Special event catering", "Dedicated manager"],
            }
          ].map((plan, index) => (
            <div key={index} className="bg-white rounded-lg p-8 shadow-lg transform transition-all duration-300 hover:scale-105 hover:shadow-xl">
              <h3 className="text-2xl font-bold mb-4">{plan.title}</h3>
              <p className="text-3xl font-bold mb-6">PKR. {plan.price}</p>
              <ul className="space-y-3 mb-8">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-center">
                    <Check className="w-5 h-5 text-[#9b1c31] mr-2" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              <Button className="w-full bg-[#9b1c31] hover:bg-[#7a1e2e] text-white rounded-md transition-all duration-300">
                Choose Plan
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
export default PricingSection;