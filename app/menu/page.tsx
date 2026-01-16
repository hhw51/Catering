import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { FaWhatsapp, FaInstagram, FaEnvelope } from "react-icons/fa";
import MenuDownloadButton from "@/components/MenuDownloadButton";

export const metadata: Metadata = {
  title: "Our Menu | Fozia's Kitchen",
  description: "Explore the 2026 Buffet Menu by Fozia's Kitchen. View or download our full selection of catering options including Sandwich Platters, Mains, and Indo-Chinese fusion.",
};

const menu = [
  {
    section: "Premium Sandwich Platters",
    description: "Our high-end selection of freshly prepared specialty sandwiches.",
    items: [
      { name: "Mango & Chicken", tags: "25 pieces" },
      { name: "Chicken Club Sandwich", tags: "25 pieces" },
      { name: "Falafel & Hummus Wraps (Vegan)", tags: "16 pieces" },
    ],
  },
  {
    section: "Basic Sandwich Platters",
    description: "Classic crowd favorites. Choose any 3 fillings for an assorted platter.",
    items: [
      { name: "Chicken Mayo", tags: "32 pieces" },
      { name: "Cheese", tags: "32 pieces" },
      { name: "Tuna", tags: "32 pieces" },
      { name: "Ham", tags: "32 pieces" },
      { name: "Egg Mayo", tags: "32 pieces" },
      { name: "Assorted Sandwich Platter", tags: "32 pieces - Choose any 3 fillings" },
    ],
  },
  {
    section: "Pasta Platters",
    description: "Satisfying pasta dishes prepared fresh for your event.",
    items: [
      { name: "Cheese & Tomato Pasta", tags: "Serves 12" },
      { name: "Chicken Pasta", tags: "Serves 12" },
      { name: "Chicken Lasagna", tags: "Serves 12" },
      { name: "Lamb Lasagne", tags: "Serves 12" },
    ],
  },
  {
    section: "Starters & Kebabs",
    description: "Bite-sized delights and traditional flame-grilled kebabs.",
    items: [
      { name: "Chicken Sliders", tags: "Mini Burgers" },
      { name: "Chicken Wraps", tags: "Freshly rolled" },
      { name: "Assorted Mini Pizza", tags: "Various toppings" },
      { name: "Quiche Slices", tags: "Cheese & Onion" },
      { name: "Chicken Pastries", tags: "Savory puff pastry" },
      { name: "Cheese & Onion Pasty", tags: "Vegetarian" },
      { name: "Chicken Nuggets", tags: "5 pieces" },
      { name: "Chicken Seekh Kebab", tags: "Grilled perfection" },
      { name: "Meat Seekh Kebab", tags: "Spiced minced meat" },
      { name: "Cheesy Chicken Seekh", tags: "Melty center" },
      { name: "Cheesy Meat Seekh", tags: "Savory & rich" },
    ],
  },
  {
    section: "Hot Starters & Samosas",
    description: "Crispy, golden, and spiced appetizers.",
    items: [
      { name: "Hot & Spicy Chicken Wings", tags: "Zesty & bold" },
      { name: "Tandoori Chicken Drumsticks", tags: "Traditional clay oven style" },
      { name: "Chicken Goujons/Tenders", tags: "5 pieces" },
      { name: "Veg Samosa", tags: "Crispy vegetarian" },
      { name: "Meat Samosa", tags: "Traditional spiced meat" },
      { name: "Veg Spring Rolls", tags: "Vegan" },
      { name: "Chicken Spring Rolls", tags: "Crunchy & savory" },
      { name: "Onion Bhajis", tags: "2 pieces - Vegan" },
      { name: "Sausage Braids", tags: "Pastry rolls" },
      { name: "Chicken Skewers", tags: "Tender chunks" },
      { name: "Paneer Tikka Skewers", tags: "Vegetarian" },
      { name: "Dynamite Chicken", tags: "5 pieces - Spicy glaze" },
    ],
  },
  {
    section: "Mains & Curries",
    description: "Authentic, slow-cooked signature dishes.",
    items: [
      { name: "Chicken Biryani", tags: "Aromatic & spiced" },
      { name: "Lamb Biryani", tags: "Signature long-grain rice" },
      { name: "Butter Chicken", tags: "Mild & creamy" },
      { name: "Chicken Karahi", tags: "Wok-cooked traditional" },
      { name: "Lamb Karahi", tags: "Robust flavor" },
      { name: "Chicken Jalfrezi", tags: "Peppers & onions" },
      { name: "Chicken Spinach", tags: "Nutritious & rich" },
      { name: "Palak Paneer", tags: "Spinach & cottage cheese" },
      { name: "Lamb Keema & Peas Curry", tags: "Minced meat specialty" },
      { name: "Mixed Veg", tags: "Seasonally fresh" },
      { name: "Channay", tags: "Chickpea curry" },
      { name: "Daal", tags: "Slow-cooked lentils" },
    ],
  },
  {
    section: "Rice, Breads & Indo-Chinese",
    description: "Essential accompaniments and fusion favorites.",
    items: [
      { name: "Chicken/Lamb Pilau", tags: "Fragrant rice" },
      { name: "Plain Pilau Rice", tags: "Mildly spiced" },
      { name: "White Rice", tags: "Steamed" },
      { name: "Naan", tags: "Freshly baked" },
      { name: "Chicken Manchurian", tags: "Sweet & sour fusion" },
      { name: "Egg Fried Rice", tags: "Classic side" },
      { name: "Chicken Hakka Noodles", tags: "Stir-fry style" },
    ],
  },
  {
    section: "Fruit & Desserts",
    description: "Sweet endings for a perfect meal.",
    items: [
      { name: "Fruit Kebab", tags: "Fresh seasonal fruit" },
      { name: "Fruit Platter", tags: "Serves 10–15" },
      { name: "Gajjar Halwa", tags: "Traditional carrot dessert" },
      { name: "Kheer", tags: "Creamy rice pudding" },
    ],
  },
];

export default function MenuPage() {
  return (
    <main className="lg:mt-36 mt-24 mb-10 px-4 sm:px-8 max-w-7xl mx-auto overflow-x-hidden">
      
      <MenuDownloadButton />

      <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-bold text-[#154551] mb-4">Buffet Menu 2026</h1>
          <p className="text-gray-600 max-w-2xl mx-auto italic">
              Welcome Soft Drinks & tailored packages available as per event’s requirement.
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
          <p className="text-base md:text-lg text-zinc-700 mb-6 font-medium">
            {section.description}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-8 gap-x-12">
            {section.items.map((item, index) => (
              <div key={index} className="border-l-2 border-gray-100 pl-4 transition-all hover:border-[#C60151] group">
                <h4 className="text-lg md:text-xl font-semibold mb-1 text-[#154551] group-hover:text-[#C60151] transition-colors">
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

      {/* --- REFINED CONTACT SECTION --- */}
      <div className="mt-20 p-6 md:p-10 bg-white border border-gray-100 shadow-xl rounded-2xl text-center max-w-3xl mx-auto">
          <h3 className="text-2xl md:text-3xl font-bold text-[#154551] mb-3">Ready to Plan Your Event?</h3>
          <p className="text-gray-600 mb-8 text-sm md:text-base leading-relaxed">
            Buffet setup is available at an additional cost. Pricing depends on the number of guests and dishes required.
          </p>
          
          <div className="flex flex-col items-center gap-6">
            {/* Primary Contact Button - Compact & Pill-shaped */}
            <Link href="/contact" className="w-full sm:w-auto">
              <button className="w-full sm:w-auto bg-[#C60151] text-white px-6 py-2.5 rounded-full font-bold text-base hover:bg-[#a50143] transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2 cursor-pointer">
                <FaEnvelope className="text-sm" /> Get a Personalised Quote
              </button>
            </Link>

            {/* Social Quick Links - Properly Aligned */}
            <div className="flex flex-col sm:flex-row items-center gap-3 mt-2">
              <span className="text-gray-400 text-sm font-medium">Or reach out via:</span>
              <div className="flex items-center gap-3">
                <a 
                  href="https://wa.me/+447543763836" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="bg-[#25D366] p-2.5 rounded-full text-white hover:scale-110 transition-transform shadow-sm"
                >
                  <FaWhatsapp className="w-5 h-5" />
                </a>
                <a 
                  href="https://www.instagram.com/foziaskitchen2022" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="bg-[#C13584] p-2.5 rounded-full text-white hover:scale-110 transition-transform shadow-sm"
                >
                  <FaInstagram className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>
          
          <p className="mt-8 text-[11px] md:text-xs text-gray-400 italic">
            * We recommend booking at least 2 weeks in advance for large gatherings.
          </p>
      </div>
    </main>
  );
}