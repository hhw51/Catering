/* eslint-disable react/no-unescaped-entities */
// pages/gallery/page.tsx
"use client"
import React, { useEffect, useState } from "react";
import Head from "next/head";
import BeautifulGallery from "../../components/Gallery";

import Image from "next/image";
import Link from "next/link";

const GalleryPage = () => {
  const [isHomePage, setIsHomePage] = useState<boolean>(false);


  return (
    <>
      <Head>
        <title>Gallery | Fozia&apos;s Kitchen</title>
        <meta
          name="description"
          content="Browse our gallery of images and videos showcasing our delicious dishes and events."
        />
      </Head>

      <main id="main-content" className="py-12 bg-gray-50">
        <div className="max-w-7xl lg:mt-32 mt-16 mx-auto px-6">
          <div className="lg:flex lg:space-x-8">

            {/* Gallery Section */}
            <div className="bg-white p-6 rounded-lg shadow-lg mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Our Gallery</h2>
              <div className="mb-6">
                <Image
                  alt="Gallery"
                  src="/gallery.jpg"
                  width={300}
                  height={175}
                  className="rounded-lg shadow-md mb-4"
                />
              </div>
              <p className="text-lg text-gray-800 mb-4">
                Welcome to the gallery of Fozia's Kitchen! Here, you can explore a collection of our dishes, events, and special moments captured throughout our journey.
              </p>
              <p className="text-lg text-gray-800 mb-4">
                From mouthwatering food photos to highlights from our events, every image and video tells a story of our passion for cooking and event planning.
              </p>

              <BeautifulGallery
          autoplay={true}
          autoplaySpeed={6000}
          showArrows={true}
          showDots={true}
          className="max-w-6xl mx-auto"
        />
            </div>
          </div>
        </div>
      </main>
    </>
  );
};

export default GalleryPage;
