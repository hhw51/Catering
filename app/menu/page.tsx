import React from "react";
import Head from "next/head";

// ✅ Type definitions
type MenuItem = {
  name: string;
  tags: string;
};

type MenuSection = {
  section: string;
  description: string;
  items: MenuItem[];
};

const menu: MenuSection[] = [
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
  {
    section: "Pasta Platters",
    description: "Hearty pasta dishes serving up to 12 guests per platter.",
    items: [
      { name: "Chicken or Lamb Lasagna", tags: "Rich & cheesy" },
      { name: "Cheese & Tomato Pasta", tags: "Vegetarian favorite" },
      { name: "Chicken Pasta", tags: "Savory & creamy" },
    ],
  },
  {
    section: "Starters & Kebabs",
    description: "A wide selection of bite-sized treats and traditional grilled favorites.",
    items: [
      { name: "Chicken Sliders & Wraps", tags: "Mini burgers & portable wraps" },
      { name: "Assorted Mini Pizza", tags: "Party favorite" },
      { name: "Quiche & Pastries", tags: "Cheese, onion, or chicken fillings" },
      { name: "Chicken or Meat Seekh Kebab", tags: "Traditional or Cheesy options" },
      { name: "Chicken Skewers", tags: "Grilled to perfection" },
      { name: "Paneer Tikka Skewers", tags: "Vegetarian delight" },
    ],
  },
  {
    section: "Hot Starters & Samosas",
    description: "Crispy, spicy, and golden-fried selections.",
    items: [
      { name: "Hot & Spicy Chicken Wings", tags: "Bold flavor" },
      { name: "Tandoori Chicken Drumsticks", tags: "Smoky & tender" },
      { name: "Meat or Veg Samosas", tags: "Crispy pastry triangles" },
      { name: "Chicken or Veg Spring Rolls", tags: "Golden & crunchy" },
      { name: "Onion Bhajis (Vegan)", tags: "Spiced & deep-fried" },
      { name: "Dynamite Chicken", tags: "Spicy & saucy - 5 pieces" },
    ],
  },
  {
    section: "Mains & Curries",
    description: "Our signature hearty dishes and traditional authentic curries.",
    items: [
      { name: "Chicken/Lamb Biryani", tags: "Signature rice dish" },
      { name: "Butter Chicken", tags: "Mild & creamy" },
      { name: "Chicken or Lamb Karahi", tags: "Traditional wok-cooked" },
      { name: "Palak Paneer", tags: "Spinach & cottage cheese" },
      { name: "Lamb Keema & Peas", tags: "Flavorful minced meat" },
      { name: "Mixed Veg / Channay / Daal", tags: "Vegetarian & Vegan classics" },
    ],
  },
  {
    section: "Indo-Chinese & Sides",
    description: "A fusion of flavors and essential accompaniments.",
    items: [
      { name: "Chicken Manchurian", tags: "Sweet & spicy fusion" },
      { name: "Egg Fried Rice", tags: "The perfect side" },
      { name: "Chicken Hakka Noodles", tags: "Stir-fried goodness" },
      { name: "Chicken or Lamb Pilau", tags: "Aromatic flavored rice" },
      { name: "Fresh Naan & Roti", tags: "Baked fresh" },
    ],
  },
  {
    section: "Fruit & Desserts",
    description: "Sweet finishes to complement your meal.",
    items: [
      { name: "Fruit Kebab / Fruit Platter", tags: "Fresh & seasonal" },
      { name: "Gajjar Halwa", tags: "Warm carrot pudding" },
      { name: "Kheer", tags: "Traditional rice pudding" },
    ],
  },
];

const Menu = () => {
  return (
    <>
      <Head>
        <title>Our Menu | Fozia&apos;s Kitchen</title>
        <meta
          name="description"
          content="Explore the 2026 Buffet Menu by Fozia's Kitchen. From Premium Sandwich Platters to Authentic Biryani and Indo-Chinese."
        />
      </Head>

      <main className="lg:mt-36 mt-24 mb-10 px-4 sm:px-8 max-w-7xl mx-auto overflow-x-hidden">
        {/* PDF Download Section */}
        <div className="mb-8 text-right">
          <a
            href="/BUFFET MENU WEB VERSION.pdf" 
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block border border-[#C60151] text-[#C60151] px-4 py-2 rounded hover:bg-[#C60151] hover:text-white transition font-medium"
          >
            Download 2026 Buffet Menu (PDF)
          </a>
        </div>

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
            <p
              className="text-base md:text-lg text-zinc-700 mb-6"
              style={{ fontFamily: "Poppins", fontWeight: 400, lineHeight: "24px" }}
            >
              {section.description}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-8 gap-x-12">
              {section.items.map((item, index) => (
                <div key={index} className="border-l-2 border-gray-100 pl-4">
                  <h4
                    className="text-lg md:text-xl font-semibold mb-1 break-words whitespace-normal"
                    style={{ fontFamily: "Poppins", color: "#154551" }}
                  >
                    {item.name.toUpperCase()}
                  </h4>
                  <p
                    className="text-sm text-neutral-500 italic break-words whitespace-normal"
                    style={{ fontFamily: "Poppins", fontWeight: 400, lineHeight: "24px" }}
                  >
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
    </>
  );
};

export default Menu;