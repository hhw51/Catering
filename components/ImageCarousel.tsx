"use client"
import { Carousel, CarouselContent, CarouselItem } from "@/components/ui/carousel";
import Image from "next/image";
import { useEffect, useState } from "react";

const ImageCarousel = () => {
  const [isMobile, setIsMobile] = useState(false);

  const images = [
    "/biryani.jpeg",
    "/gol.jpeg",
    "/samos.jpeg",
  ];

  // Check if the window is mobile
  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth <= 768);
    checkMobile(); // Initial check
    window.addEventListener("resize", checkMobile); // Re-check on resize
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  return (
    <Carousel
      opts={{ align: "center", loop: true }}
      className="w-full max-w-5xl mx-auto mt-16"
    >
      <CarouselContent
        className={`${isMobile ? "carousel-content" : ""}`}
      >
        {images.map((image, index) => (
          <CarouselItem key={index} className="md:basis-1/3 lg:basis-1/5 transition-all duration-300 hover:scale-105">
            <div className={`relative aspect-square overflow-hidden rounded-full shadow-lg ${isMobile ? "scale-90" : ""}`}>
              <Image src={image} alt={`Food image ${index + 1}`} fill className="object-cover" />
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
    </Carousel>
  );
};

export default ImageCarousel;
