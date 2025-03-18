import { Button } from "@/components/ui/button";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import Image from "next/image";
import { Star } from "lucide-react";

export const SpecialCatering = () => {
  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-2 text-[#9b1c31]">Our Special Catering</h2>
          <p className="text-gray-600">
            This lesson provides a basic framework for conducting a recipe demonstration
          </p>
        </div>
        <Carousel opts={{ align: "start", loop: true }} className="w-full relative">
          <CarouselContent className="-ml-4">
            {[
              {
                name: "Bhuna Khichuri and Thai Chicken",
                price: "250",
                rating: "4.8",
                calories: "150 Kcal",
                image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c",
              },
              {
                name: "Bhuna Khichuri and Thai Chicken",
                price: "250",
                rating: "4.8",
                calories: "150 Kcal",
                image: "https://images.unsplash.com/photo-1467003909585-2f8a72700288",
              },
              {
                name: "Bhuna Khichuri and Thai Chicken",
                price: "250",
                rating: "4.8",
                calories: "150 Kcal",
                image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601",
              },
              {
                name: "Bhuna Khichuri and Thai Chicken",
                price: "250",
                rating: "4.8",
                calories: "150 Kcal",
                image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c",
              },
              {
                name: "Bhuna Khichuri and Thai Chicken",
                price: "250",
                rating: "4.8",
                calories: "150 Kcal",
                image: "https://images.unsplash.com/photo-1467003909585-2f8a72700288",
              },
              {
                name: "Bhuna Khichuri and Thai Chicken",
                price: "250",
                rating: "4.8",
                calories: "150 Kcal",
                image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601",
              },
              {
                name: "Bhuna Khichuri and Thai Chicken",
                price: "250",
                rating: "4.8",
                calories: "150 Kcal",
                image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c",
              },
              {
                name: "Bhuna Khichuri and Thai Chicken",
                price: "250",
                rating: "4.8",
                calories: "150 Kcal",
                image: "https://images.unsplash.com/photo-1467003909585-2f8a72700288",
              },
              {
                name: "Bhuna Khichuri and Thai Chicken",
                price: "250",
                rating: "4.8",
                calories: "150 Kcal",
                image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601",
              },
            ].map((item, index) => (
              <CarouselItem key={index} className="pl-4 md:basis-1/2 lg:basis-1/5">
                <div className="bg-white rounded-3xl p-4 shadow-sm">
                  <div className="relative aspect-square rounded-2xl overflow-hidden mb-4">
                    <Image src={item.image} alt={item.name} fill className="object-cover" />
                  </div>
                  <h3 className="font-medium mb-2 line-clamp-1 text-[#9b1c31]">{item.name}</h3>
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      <span className="text-sm">{item.rating}</span>
                    </div>
                    <div className="text-sm text-gray-600">{item.calories}</div>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="font-semibold">PKR. {item.price}</div>
                    <Button size="sm" className="bg-[#9b1c31] hover:bg-[#7a1324] h-8 w-8 p-0">+</Button>
                  </div>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <div className="flex justify-center gap-2 mt-8">
            <CarouselPrevious className="static bg-[#9b1c31] hover:bg-[#7a1324] text-white" />
            <CarouselNext className="static bg-[#9b1c31] hover:bg-[#7a1324] text-white" />
          </div>
        </Carousel>
      </div>
    </section>
  );
};
