import Image from "next/image";
import { Button } from "@/components/ui/button";
import Link from "next/link";

const ServicesSection = () => {
  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-12 text-[#C60151]">Our Services</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-8">
          {[
            { 
              title: "Event Catering", 
              image: "/catering.webp", 
              description: "Specialized catering services for corporate events, weddings, and parties.", 
              link: "/services",
              buttonText: "Learn More" 
            },
            { 
              title: "Customized Menus", 
              image: "/menu.webp", 
              description: "Personalized menu creation based on dietary preferences and requirements.", 
              link: "/menu",
              buttonText: "See Menu" 
            }
          ].map((service, index) => (
            <div key={index} className="bg-white rounded-lg shadow-lg p-6 transition-transform duration-300 hover:scale-105 lg:w-[700px]">
              <div className="relative w-full h-56 mb-4">
                <Image src={service.image} alt={service.title} layout="fill" objectFit="cover" className="rounded-lg" />
              </div>
              <h3 className="text-xl font-semibold text-[#C60151] mb-4">{service.title}</h3>
              <p className="text-lg text-gray-600 mb-4">{service.description}</p>
              <Link href={service.link}>
                <Button className="bg-[#C60151] text-white hover:bg-[#7a1e2e] px-4 py-2 rounded-full transition duration-300">
                  {service.buttonText}
                </Button>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;