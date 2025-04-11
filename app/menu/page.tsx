import React from "react";
import Head from "next/head";
import Link from "next/link";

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
    section: "Appetizers",
    description: "Start your event with a burst of flavor. Our appetizers set the tone for a delicious experience.",
    items: [
      { name: "Chicken Spring Roll", tags: "crispy & golden" },
      { name: "Vegetable Spring Roll (vegan)", tags: "light & crunchy" },
      { name: "Humous with Bread Sticks (v)", tags: "creamy & savory" },
      { name: "Chicken Lollipop", tags: "spicy & fun" },
      { name: "Chicken Drumstick", tags: "classic snack" },
      { name: "Chicken Wings", tags: "tangy & tender" },
      { name: "Honey Wings", tags: "sweet glaze" },
      { name: "Chicken/Lamb Kebabs", tags: "grilled perfection" },
      { name: "Tandoori Chicken", tags: "smoky & bold" },
      { name: "Chicken Strips", tags: "crispy bites" },
      { name: "Chicken Pakoras", tags: "deep-fried delight" },
      { name: "Onion Bhajis (v)", tags: "crunchy & spiced" },
      { name: "Paneer Skewers (v)", tags: "cheesy bites" },
      { name: "Chickeb Skewers", tags: "tender chunks" },
      { name: "Papri Chaat", tags: "tangy & sweet" },
      { name: "Samosa Chaat", tags: "spicy twist" },
      { name: "Gol Gappay", tags: "bursting flavor" },
    ],
  },
  {
    section: "Mains",
    description: "Hearty and comforting dishes that make the centerpiece of your meal.",
    items: [
      { name: "Chicken or Lamb Karahi", tags: "bold & flavorful" },
      { name: "Chicken or Lamb Jalfrezi", tags: "spicy & saucy" },
      { name: "Aloo Gosht (Lamb & Potato Curry)", tags: "traditional" },
      { name: "Chicken Spinach", tags: "nutritious & rich" },
      { name: "Mixed Vegetables (v)", tags: "vegetarian" },
      { name: "Daal", tags: "protein-rich classic" },
      { name: "Chick Peas Curry (Lahori Channay) - (v)", tags: "vegan & hearty" },
      { name: "Chicken/Lamb Biryani (Signature Dish)", tags: "signature rice dish" },
      { name: "Sandwich Platters", tags: "variety & convenient" },
    ],
  },
  {
    section: "Options",
    description: "Flexible and fast! Choose from a variety of satisfying wraps and sliders.",
    items: [
      { name: "Egg Mayo, Chicken Mayo, Cheese Sandwich", tags: "classic flavors" },
      { name: "Chicken Egg & Mayo Sandwich", tags: "creamy & filling" },
      { name: "Falafel & Humous Wraps (Vegan)", tags: "vegan & delicious" },
      { name: "Chicken Wraps", tags: "portable & tasty" },
      { name: "Chicken or Beef Sliders", tags: "bite-sized burgers" },
    ],
  },
  {
    section: "Desserts",
    description: "Finish strong with sweet delights that leave a lasting impression.",
    items: [
      { name: "Kheer", tags: "creamy rice pudding" },
      { name: "Gulab Jam", tags: "sweet syrupy treat" },
      { name: "Trifle", tags: "layered dessert" },
      { name: "Cupcakes", tags: "colorful & fun" },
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
          content="Explore the diverse menu offered by Fozia's Kitchen. From appetizers to desserts, we have something to satisfy every taste."
        />
      </Head>

      <main className="lg:mt-36 mt-24 mb-10 px-4 sm:px-8 max-w-7xl mx-auto overflow-x-hidden">
        <div className="mb-8 text-right">
          <a
            href="/menu.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block border border-pink-500 text-pink-500 px-4 py-2 rounded hover:bg-pink-500 hover:text-white transition"
          >
            Download Full Menu (PDF)
          </a>
        </div>

        {menu.map((section) => (
          <div key={section.section} className="mb-16">
            <h2
              className="text-3xl sm:text-[56px] leading-tight font-normal mb-2 break-words"
              style={{ fontFamily: "HighVoltage", color: "#154551" }}
            >
              {section.section.toUpperCase()}
            </h2>
            <div className="h-1 w-24 bg-pink-500 mb-6"></div>
            <p
              className="text-base md:text-lg text-zinc-700 mb-6"
              style={{ fontFamily: "Poppins", fontWeight: 400, lineHeight: "24px" }}
            >
              {section.description}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-8 gap-x-12">
              {section.items.map((item, index) => (
                <div key={index}>
                  <h4
                    className="text-lg md:text-xl font-semibold mb-1 break-words whitespace-normal"
                    style={{ fontFamily: "Poppins", color: "#154551" }}
                  >
                    {item.name.toUpperCase()}
                  </h4>
                  <p
                    className="text-sm text-neutral-700 break-words whitespace-normal"
                    style={{ fontFamily: "Poppins", fontWeight: 400, lineHeight: "24px" }}
                  >
                    {item.tags}
                  </p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </main>
    </>
  );
};

export default Menu;
