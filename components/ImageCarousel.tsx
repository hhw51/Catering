import { Carousel, CarouselContent, CarouselItem } from "@/components/ui/carousel";
import Image from "next/image";

const ImageCarousel = () => {
  return (
    <Carousel opts={{ align: "center", loop: true }} className="w-full max-w-5xl mx-auto mt-16">
      <CarouselContent>
        {[
          "https://images.unsplash.com/photo-1546069901-ba9599a7e63c",
          "https://images.unsplash.com/photo-1467003909585-2f8a72700288",
          "https://images.unsplash.com/photo-1473093295043-cdd812d0e601",
        ].map((image, index) => (
          <CarouselItem key={index} className="md:basis-1/3 lg:basis-1/5 transition-all duration-300 hover:scale-105">
            <div className="relative aspect-square overflow-hidden rounded-full shadow-lg">
              <Image src={`${image}?auto=format&fit=crop&w=300&q=80`} alt={`Food image ${index + 1}`} fill className="object-cover" />
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
    </Carousel>
  );
};
export default ImageCarousel;