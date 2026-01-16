import React from "react";
import type { Metadata } from "next";
import MenuDownloadButton from "@/components/MenuDownloadButton"; // Use your alias or relative path

export const metadata: Metadata = {
  title: "Our Menu | Fozia's Kitchen",
  description: "Explore the 2026 Buffet Menu by Fozia's Kitchen. View or download our full selection of catering options.",
};

// ✅ Move data outside the component for better performance
const menu = [
  {
    section: "Sandwich Platters",
    description: "Freshly prepared premium and basic platters, perfect for any gathering.",
    items: [
      { name: "Mango & Chicken", tags: "Premium - 25 pieces" },
      { name: "Chicken Club Sandwich", tags: "Premium - 25 pieces" },
      { name: "Falafel & Hummus Wraps (Vegan)", tags: "Premium - 16 pieces" },
      { name: "Chicken Mayo", tags: "32 pieces" },
      { name: "Cheese / Tuna / Egg Mayo", tags: "32 pieces" },
      { name: "Assorted Sandwich Platter", tags: "Choose any 3 fillings - 32 pieces" },
    ],
  },
  // ... (Paste all your other menu sections here)
];

export default function MenuPage() {
  return (
    <main className="lg:mt-36 mt-24 mb-10 px-4 sm:px-8 max-w-7xl mx-auto overflow-x-hidden">
      
      {/* Interactive Client Component */}
      <MenuDownloadButton />

      <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-bold text-[#154551] mb-4">Buffet Menu 2026</h1>
          <p className="text-gray-600 max-w-2xl mx-auto italic">
              Tailored packages available as per event’s requirement. Please contact us for a personalised quote.
          </p>
      </div>

      {menu.map((section) => (
        <div key={section.section} className="mb-16">
          <h2
            className="text-3xl sm:text-[56px] leading-tight font-normal mb-2 break-words"
            style={{ fontFamily: "HighVoltage", color: "#154551" }}
          >
            {section.section.toUpperCase()}
          </h2>
          <div className="h-1 w-24 bg-[#C60151] mb-6"></div>
          <p className="text-base md:text-lg text-zinc-700 mb-6">
            {section.description}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-8 gap-x-12">
            {section.items.map((item, index) => (
              <div key={index} className="border-l-2 border-gray-100 pl-4">
                <h4 className="text-lg md:text-xl font-semibold mb-1 text-[#154551]">
                  {item.name.toUpperCase()}
                </h4>
                <p className="text-sm text-neutral-500 italic">
                  {item.tags}
                </p>
              </div>
            ))}
          </div>
        </div>
      ))}

      <div className="mt-20 p-8 bg-gray-100 rounded-lg text-center">
          <h3 className="text-2xl font-bold text-[#154551] mb-4">Additional Information</h3>
          <p className="text-gray-700">Buffet setup is available at an additional cost.</p>
          <p className="text-gray-700">Pricing depends on the number of guests and dishes required.</p>
      </div>
    </main>
  );
}