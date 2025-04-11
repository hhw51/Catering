import React from "react";
import Head from "next/head";
import Image from "next/image";
import Link from "next/link";

const Services = () => {
  return (
    <>
      <Head>
        <title>Our Services | Fozia&apos;s Kitchen</title>
        <meta
          name="description"
          content="Explore the range of catering services provided by Fozia's Kitchen. From event catering to customized menus, we offer tailored services for every occasion."
        />
      </Head>

      <main id="main-content" className="lg:mt-32 mt-16 py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="lg:flex lg:space-x-8">
            {/* Left Side Content */}
            <div className="bg-white p-6 rounded-lg shadow-lg h-fit mb-8 lg:mb-0 lg:w-1/3">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Our Services</h2>
              <p className="text-lg text-gray-800 mb-4">
                Fozia&apos;s Kitchen offers a wide range of catering services designed to meet your specific needs. Whether you&apos;re hosting a corporate event, wedding, or social gathering, our team is here to make your occasion memorable with fresh and delicious food.
              </p>
              <p className="text-lg text-gray-800 mb-4">
                With years of experience, we provide customized menu options, event catering, and meal delivery services, ensuring that each event is catered to perfection.
              </p>
              <p className="text-lg text-gray-800 mb-4">
                Explore our services and see how we can bring culinary excellence to your next event.
              </p>
            </div>

            {/* Right Side Content */}
            <div className="lg:w-2/3 space-y-8">
              {/* Meal Delivery */}
              <div className="bg-white p-6 rounded-lg shadow-lg">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Meal Delivery</h3>
                <div className="flex flex-col sm:flex-row items-center gap-4 mb-4">
                  <Image
                    alt="Meal Delivery"
                    src="/meal.webp"
                    width={150}
                    height={100}
                    className="rounded-lg shadow-md w-full sm:w-[400px] sm:h-[150px] h-auto object-cover"
                  />
                  <p className="text-lg text-gray-800">
                    Weekly fresh meal deliveries tailored to your needs, with calorie counts. Enjoy nutritious, home-cooked meals delivered straight to your door.
                  </p>
                </div>
              </div>

              {/* Event Catering */}
              <div className="bg-white p-6 rounded-lg shadow-lg">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Event Catering</h3>
                <div className="flex flex-col sm:flex-row items-center gap-4 mb-4">
                  <Image
                    alt="Event Catering"
                    src="/catering.webp"
                    width={150}
                    height={100}
                    className="rounded-lg shadow-md w-full sm:w-[400px] sm:h-[150px] h-auto object-cover"
                  />
                  <p className="text-lg text-gray-800">
                    Specialized catering services for corporate events, weddings, and parties. Let us take care of the food, so you can focus on enjoying the occasion.
                  </p>
                </div>
              </div>

              {/* Customized Menus */}
              <div className="bg-white p-6 rounded-lg shadow-lg">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Customized Menus</h3>
                <div className="flex flex-col sm:flex-row items-center gap-4 mb-4">
                  <Image
                    alt="Customized Menus"
                    src="/menu.webp"
                    width={150}
                    height={100}
                    className="rounded-lg shadow-md w-full sm:w-[400px] sm:h-[150px] h-auto object-cover"
                  />
                  <p className="text-lg text-gray-800">
                    Personalized menu creation based on dietary preferences and requirements. We will create a menu that suits your guests&apos; tastes and needs.
                  </p>
                </div>
              </div>

              {/* Video Section */}
              <div className="bg-white p-6 rounded-lg shadow-lg">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">See Our Work</h3>
                <div className="flex flex-wrap justify-center gap-4">
                  <iframe
                    width="100%"
                    height="315"
                    src="https://www.youtube.com/embed/jIHAcf8wwI0"
                    title="YouTube video player"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="rounded-lg shadow-md"
                  ></iframe>

                  <iframe
                    width="100%"
                    height="315"
                    src="https://www.youtube.com/embed/ebSm80N1Im0"
                    title="YouTube video player"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="rounded-lg shadow-md"
                  ></iframe>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
};

export default Services;
