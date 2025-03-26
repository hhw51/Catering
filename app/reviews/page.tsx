"use client";

import React from "react";
import Head from "next/head";
import Link from "next/link";
import { FaStar } from "react-icons/fa"; // Importing the star icon

const AllReviews = () => {
  // Function to render the stars based on the rating
  const renderStars = (rating: number) => {
    let stars = [];
    for (let i = 0; i < 5; i++) {
      stars.push(
        <FaStar
          key={i}
          className={`inline-block ${i < rating ? "text-yellow-500" : "text-gray-300"}`}
        />
      );
    }
    return stars;
  };

  return (
    <>
      <Head>
        <title>All Reviews | Fozia&apos;s Kitchen</title>
        <meta
          name="description"
          content="Read all the glowing reviews from our satisfied customers. See why Fozia's Kitchen is the go-to catering service for your next event. Place your review today!"
        />
        <meta
          name="keywords"
          content="reviews, catering reviews, food delivery reviews, event catering reviews, testimonials, Fozia's Kitchen"
        />
      </Head>

      <main id="main-content" className="lg:mt-32 mt-16 py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="lg:flex lg:space-x-8">

            {/* Left Side Content */}
            <div className="bg-white p-6 rounded-lg shadow-lg h-fit mb-8 lg:mb-0 lg:w-1/3">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">What Our Customers Are Saying</h2>
              <p className="text-lg text-gray-800 mb-4">
                At Fozia&apos;s Kitchen, we&apos;re committed to delivering top-quality catering services. But don&apos;t just take our word for it—hear from the many satisfied customers who&apos;ve trusted us with their events!
              </p>
              <p className="text-lg text-gray-800 mb-4">
                From corporate events to private parties, our team ensures that every guest is served with exceptional meals. Check out our reviews below to see why our clients love our service.
              </p>
              <p className="text-lg text-gray-800 mb-4">
                Ready to share your own experience? Click below to leave your review on Google and help others find the best catering services in town.
              </p>
              <Link
                href="https://g.page/r/Cd6svuZ0aIsREAE/review"
                target="_blank"
                className="bg-[#9b1c31] text-white px-6 py-2 rounded-full hover:bg-[#b02a3b] transition duration-300"
              >
                Leave a Review
              </Link>
            </div>

            {/* Right Side Content (List of Reviews) */}
            <div className="lg:w-2/3 space-y-8">
              {/* Review 1 */}
              <div className="bg-white p-6 rounded-lg shadow-lg">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Delicious & Fresh!</h3>
                <div className="flex items-center mb-4">
                  <p className="text-lg text-gray-800">
                    I recently hired Fozia&apos;s Kitchen as the catering provider for a corporate event. We decided on a menu of chicken chapli kebabs, vegetable samosas, vegetable biryani, chicken biryani, mixed vegetable curry and naan. Throughout the entire planning process, Fozia and her team were friendly, reliable and very approachable. The set-up for the event was completed to a high standard and professionally and the food received endless compliments from all attendees with great portion sizes, particularly the biryani which is her speciality. The experience was brilliant and we would be more than happy to work with Fozia&apos;s Kitchen for further events and recommend the team to anyone wanting authentic South Asian cuisine for events.
                  </p>
                </div>
                <div className="flex items-center space-x-2 mb-2">
                  {renderStars(5)} {/* Display 5 stars for this review */}
                </div>
                <p className="text-sm text-gray-600">Suleha Baig</p>
              </div>

              {/* Review 2 */}
              <div className="bg-white p-6 rounded-lg shadow-lg">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Amazing Corporate Catering!</h3>
                <div className="flex items-center mb-4">
                  <p className="text-lg text-gray-800">
                    Fozias Kitchen provided a fantastic service to our corporate event. The food was delicious and the service was exceptional. I would definitely recommend and if I could give 10/10 then I would.
                  </p>
                </div>
                <div className="flex items-center space-x-2 mb-2">
                  {renderStars(5)} {/* Display 5 stars for this review */}
                </div>
                <p className="text-sm text-gray-600">Martin Veznaver</p>
              </div>

              {/* Review 3 */}
              <div className="bg-white p-6 rounded-lg shadow-lg">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Perfect for Family Events</h3>
                <div className="flex items-center mb-4">
                  <p className="text-lg text-gray-800">
                    Food is absolutely amazing, gets it perfect every time and lovely people. Will definitely continue to order 😊 x …
                  </p>
                </div>
                <div className="flex items-center space-x-2 mb-2">
                  {renderStars(5)} {/* Display 5 stars for this review */}
                </div>
                <p className="text-sm text-gray-600">MimiLuvzU</p>
              </div>

              {/* Additional Reviews Section */}
              <div className="bg-white p-6 rounded-lg shadow-lg">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Read More Customer Reviews</h3>
                <p className="text-lg text-gray-800 mb-4">
                  These are just a few of the glowing reviews we&apos;ve received! Head over to Google Reviews to read more from our happy clients and see how Fozia&apos;s Kitchen can make your next event unforgettable.
                </p>
                <Link
                  href="https://g.page/r/Cd6svuZ0aIsREAE/review"
                  target="_blank"
                  className="bg-[#9b1c31] text-white px-6 py-2 rounded-full hover:bg-[#b02a3b] transition duration-300"
                >
                  Read More Reviews
                </Link>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
};

export default AllReviews;
