"use client";

import React from "react";
import Head from "next/head";
import Link from "next/link";
import { Star } from "lucide-react";

const reviews = [
  {
    name: "Suleha Baig",
    review: `I recently hired Fozia's Kitchen as the catering provider for a corporate event. The food received endless compliments from all attendees, especially the biryani. The experience was brilliant!`,
  },
  {
    name: "Martin Veznaver",
    review: `Fozias Kitchen provided a fantastic service to our corporate event. The food was delicious and the service was exceptional. I would definitely recommend and if I could give 10/10 then I would.`,
  },
  {
    name: "MimiLuvzU",
    review: `Food is absolutely amazing, gets it perfect every time and lovely people. Will definitely continue to order 😊 x …`,
  },
  {
    name: "Daniela Biro",
    review: `The food was absolutely delicious, a lot of flavour and clearly made with fresh ingredients. The portion sizes were generous. Great value for money and quality.`,
  },
  {
    name: "Bienhameen",
    review: `Fozia’s Kitchen nailed it at our corporate event. Highly professional, and the food was packed with flavor.`,
  },
  {
    name: "Uzair Warriach",
    review: `I had a wonderful experience, they are giving the best taste!`,
  },
];

const AllReviews = () => {
  return (
    <>
      <Head>
        <title>All Reviews | Fozia&apos;s Kitchen</title>
        <meta
          name="description"
          content="Read all the glowing reviews from our satisfied customers. See why Fozia's Kitchen is the go-to catering service for your next event. Place your review today!"
        />
      </Head>

      <main className="lg:mt-32 mt-16 py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-12 text-[#C60151]">
            What Our Customers Are Saying
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {reviews.map((item, i) => (
              <div
                key={i}
                className="bg-white rounded-lg p-6 shadow-lg transform transition-all duration-300 hover:scale-105 hover:shadow-lg hover:border-[#9b1c31]"
              >
                <div className="mb-4">
                  <h4 className="font-semibold text-[#9b1c31]">{item.name}</h4>
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className="w-4 h-4 text-yellow-400 fill-current"
                      />
                    ))}
                  </div>
                </div>
                <p className="text-gray-600">{item.review}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <p className="text-lg text-gray-700 mb-4">
              Want to share your own experience? Help others discover us!
            </p>
            <Link
              href="https://g.page/r/Cd6svuZ0aIsREAE/review"
              target="_blank"
              className="bg-[#9b1c31] text-white px-6 py-2 rounded-full hover:bg-[#b02a3b] transition duration-300"
            >
              Leave a Review
            </Link>
          </div>
        </div>
      </main>
    </>
  );
};

export default AllReviews;
