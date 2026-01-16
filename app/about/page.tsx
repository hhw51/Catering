import React from "react";
import Head from "next/head";
import Image from "next/image";
import Link from "next/link";

const AboutUs = () => {
  return (
    <>
      <Head>
        <title>About Us | Fozia&apos;s Kitchen</title>
        <meta
          name="description"
          content="Learn more about Fozia's Kitchen, our values, and the team that brings delicious food to your events."
        />
      </Head>

      <main id="main-content" className="py-12 bg-gray-50">
        <div className="max-w-7xl lg:mt-32 mt-16 mx-auto px-6">
          <div className="lg:flex lg:space-x-8">

            {/* About Us Content */}
            <div className="bg-white p-6 rounded-lg shadow-lg">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Our Company</h2>
              <div className="mb-6">
                <Image
                  alt="About Us"
                  src="/logoo.PNG"
                  width={300}
                  height={175}
                  className="rounded-lg shadow-md mb-4"
                />
              </div>
                <strong>About Us</strong><br />
              <p className="text-lg text-gray-800 mb-4">
              Welcome to Fozia&apos;s Kitchen, a homegrown business dedicated to bringing you authentic flavors and unforgettable dining experiences. At Fozia&apos;s Kitchen, we believe in the power of food to create memories, and that&apos;s why we use only the finest quality ingredients and time-honored recipes passed down through generations.               </p>
              <p className="text-lg text-gray-800 mb-4">
              Whether you&apos;re planning a birthday party, social gathering, corporate lunch, wedding, engagement, or even a funeral, we provide catering services tailored to your event&apos;s needs. From intimate gatherings to grand celebrations, our passion for cooking and commitment to excellence ensures that every dish is a true reflection of love and care.               </p>

              <p className="text-lg text-gray-800 mb-4">
              Let us be a part of your special moments and delight your guests with exceptional food that will leave them coming back for more.              </p>

              <h3 className="text-xl font-semibold text-gray-900 mt-8 mb-4">Our Core Competency</h3>
              <p className="text-lg text-gray-800 mb-4">
                We consistently provide exceptional service with a distinguished presentation. Our culinary creativity and friendly service ensure that clients keep coming back for more.
              </p>

              <h3 className="text-xl font-semibold text-gray-900 mt-8 mb-4">Event Specialists & Client Services</h3>
              <p className="text-lg text-gray-800 mb-4">
                Our event specialists can assist you with menu development, custom proposals, and cost summaries. If you don’t see what you’re looking for, feel free to reach out, and we will create a tailored plan for your event.
              </p>
            </div>

          </div>

          {/* Meet the Team Section */}
          <div className="mt-16">
            <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">Meet the Team</h2>
            
            {/* Team Image - Centered and Smaller */}
            <div className="flex justify-center mb-12">
              <Image
                alt="Team"
                src="/meet.jpg" 
                width={400} // Reduced from 600
                height={266}
                className="rounded-lg shadow-md object-cover"
              />
            </div>
            
            {/* Team Member Descriptions */}
            <div className="lg:flex lg:space-x-8 justify-center">
              {/* Left Card: Fozia Sheikh */}
              <div className="bg-white p-6 rounded-lg shadow-lg text-center mb-8 lg:mb-0 lg:w-1/3">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Fozia Sheikh</h3>
                <p className="text-lg text-gray-800">Executive Chef</p>
                <p className="text-lg text-gray-800 mt-2">
                  Fozia is the heart of our kitchen, bringing over 10 plus years of experience in culinary arts to lead our team in creating mouthwatering meals.
                </p>
              </div>

              {/* Right Card: Hassan Asif */}
              <div className="bg-white p-6 rounded-lg shadow-lg text-center mb-8 lg:mb-0 lg:w-1/3">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Hassan Asif</h3>
                <p className="text-lg text-gray-800">Managing Director</p>
                <p className="text-lg text-gray-800 mt-2">
                  Hassan coordinates all our events with precision, ensuring each event runs smoothly, and your experience is seamless and memorable.
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
};

export default AboutUs;