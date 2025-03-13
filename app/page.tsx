import { Button } from "@/components/ui/button";
import { ChefHat, Clock, Truck, Star, Check, Apple, PlaySquare } from "lucide-react";
import Image from "next/image";
import { Leaf } from "lucide-react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 bg-white z-50 py-4">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Leaf className="w-8 h-8 text-[#4ADE80]" />
            </div>
            <div className="hidden md:flex items-center gap-8">
              <a href="#" className="text-gray-600 hover:text-gray-900">About</a>
              <a href="#" className="text-gray-600 hover:text-gray-900">Menus</a>
              <a href="#" className="text-gray-600 hover:text-gray-900">Pricing</a>
              <a href="#" className="text-gray-600 hover:text-gray-900">Services</a>
            </div>
            <Button className="bg-[#4ADE80] hover:bg-[#22c55e] text-white">
              Get the App
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-col items-center text-center max-w-3xl mx-auto">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
              Your Favorite Food
              <br />
              <span className="relative">
                Delivered Hot & Fresh
                <svg
                  className="absolute -right-12 -bottom-2"
                  width="80"
                  height="24"
                  viewBox="0 0 80 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M2 22C2 22 28.7945 2 78 2"
                    stroke="#4ADE80"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h1>
            <p className="text-lg text-gray-600 mb-8 max-w-2xl">
              Best food catering service in your town. We are ready to serve your desire. The
              ultimate destination for all your healthy food delivery needs.
            </p>
            <div className="flex gap-4">
              <Button size="lg" className="bg-[#4ADE80] hover:bg-[#22c55e] text-white px-8">
                Order Now
              </Button>
              <Button size="lg" variant="outline" className="px-8">
                See the menu
              </Button>
            </div>
          </div>
        </div>

        {/* Image Carousel */}
        <div className="container mx-auto px-4 mt-16">
          <Carousel
            opts={{
              align: "center",
              loop: true,
            }}
            className="w-full max-w-5xl mx-auto"
          >
            <CarouselContent>
              {[
                "https://images.unsplash.com/photo-1546069901-ba9599a7e63c",
                "https://images.unsplash.com/photo-1467003909585-2f8a72700288",
                "https://images.unsplash.com/photo-1473093295043-cdd812d0e601",
                "https://images.unsplash.com/photo-1540914124281-342587941389",
                "https://images.unsplash.com/photo-1512621776951-a57141f2eefd",
              ].map((image, index) => (
                <CarouselItem key={index} className="md:basis-1/3 lg:basis-1/5">
                  <div className="relative aspect-square overflow-hidden rounded-full">
                    <Image
                      src={`${image}?auto=format&fit=crop&w=300&q=80`}
                      alt={`Food image ${index + 1}`}
                      fill
                      className="object-cover"
                    />
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>
        </div>
      </section>

      {/* How it works */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-2">How it works</h2>
            <p className="text-gray-600">
              This lesson provides a basic framework for conducting a recipe demonstration
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              {
                number: "01",
                title: "Fresh & Nutritious",
                description: "Offers fresh foods and calculate calories, portion size.",
              },
              {
                number: "02",
                title: "Pick Meals",
                description: "Offers fresh foods and calculate calories, portion size.",
              },
              {
                number: "03",
                title: "Place A Order",
                description: "Offers fresh foods and calculate calories, portion size.",
              },
              {
                number: "04",
                title: "Fast Delivery",
                description: "Offers fresh foods and calculate calories, portion size.",
              },
            ].map((item, index) => (
              <div
                key={index}
                className="bg-[#4ADE80] bg-opacity-20 rounded-2xl p-6 relative"
              >
                <div className="absolute top-4 left-4 bg-black text-white text-sm font-medium rounded-full w-6 h-6 flex items-center justify-center">
                  {item.number}
                </div>
                <h3 className="text-xl font-semibold mb-3 mt-6">{item.title}</h3>
                <p className="text-gray-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Special Catering */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-2">Our special Catering</h2>
            <p className="text-gray-600">
              This lesson provides a basic framework for conducting a recipe demonstration
            </p>
          </div>
          <Carousel
            opts={{
              align: "start",
              loop: true,
            }}
            className="w-full relative"
          >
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
                  image: "https://images.unsplash.com/photo-1540914124281-342587941389",
                },
                {
                  name: "Bhuna Khichuri and Thai Chicken",
                  price: "250",
                  rating: "4.8",
                  calories: "150 Kcal",
                  image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd",
                },
              ].map((item, index) => (
                <CarouselItem key={index} className="pl-4 md:basis-1/2 lg:basis-1/5">
                  <div className="bg-white rounded-3xl p-4 shadow-sm">
                    <div className="relative aspect-square rounded-2xl overflow-hidden mb-4">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <h3 className="font-medium mb-2 line-clamp-1">{item.name}</h3>
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        <span className="text-sm">{item.rating}</span>
                      </div>
                      <div className="text-sm text-gray-600">{item.calories}</div>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="font-semibold">PKR. {item.price}</div>
                      <Button size="sm" className="bg-[#4ADE80] hover:bg-[#22c55e] h-8 w-8 p-0">
                        +
                      </Button>
                    </div>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <div className="flex justify-center gap-2 mt-8">
              <CarouselPrevious className="static bg-[#4ADE80] hover:bg-[#22c55e] text-white" />
              <CarouselNext className="static bg-[#4ADE80] hover:bg-[#22c55e] text-white" />
            </div>
          </Carousel>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { number: "10K+", label: "Total customers" },
              { number: "09+", label: "Years of experience" },
              { number: "12K", label: "Total documents" },
              { number: "4.9", label: "Average rating" },
            ].map((stat, index) => (
              <div key={index} className="bg-[#4ADE80] bg-opacity-10 rounded-lg p-6 text-center transform transition-all duration-300 hover:scale-105">
                <h3 className="text-3xl font-bold mb-2">{stat.number}</h3>
                <p className="text-gray-600">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Plan Event Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Plan Event With Us</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Corporate Events",
                image: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2340&q=80",
              },
              {
                title: "Wedding Ceremonies",
                image: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2340&q=80",
              },
              {
                title: "Social Gatherings",
                image: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2340&q=80",
              },
            ].map((event, index) => (
              <div key={index} className="relative h-64 rounded-lg overflow-hidden group transform transition-all duration-300 hover:scale-105">
                <Image
                  src={event.image}
                  alt={event.title}
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center">
                  <h3 className="text-white text-2xl font-semibold">{event.title}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Pricing</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {[
              {
                title: "Weekly",
                price: "2000/Week",
                features: ["Fresh ingredients daily", "Menu customization", "Free delivery"],
              },
              {
                title: "Monthly",
                price: "6000/Month",
                features: ["All weekly features", "Priority support", "Special event catering", "Dedicated manager"],
              },
            ].map((plan, index) => (
              <div key={index} className="bg-white rounded-lg p-8 shadow-lg transform transition-all duration-300 hover:scale-105">
                <h3 className="text-2xl font-bold mb-4">{plan.title}</h3>
                <p className="text-3xl font-bold mb-6">PKR. {plan.price}</p>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-center">
                      <Check className="w-5 h-5 text-[#4ADE80] mr-2" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <Button className="w-full bg-[#4ADE80] hover:bg-[#22c55e]">
                  Choose Plan
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Customer Thoughts */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Customer thoughts</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[1, 2, 3].map((_, index) => (
              <div key={index} className="bg-white rounded-lg p-6 shadow-lg transform transition-all duration-300 hover:scale-105">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 rounded-full bg-gray-200 mr-4"></div>
                  <div>
                    <h4 className="font-semibold">John Doe</h4>
                    <div className="flex">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                      ))}
                    </div>
                  </div>
                </div>
                <p className="text-gray-600">
                  &quot;The food quality and service were exceptional. Everything was perfectly prepared
                  and the staff was professional and attentive.&quot;
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mobile App Download */}
      <section className="py-20 bg-[#4ADE80] bg-opacity-10">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="md:w-1/2 mb-8 md:mb-0">
              <h2 className="text-3xl font-bold mb-4">
                Download Our Mobile App to Make It Easier
              </h2>
              <p className="text-gray-600 mb-8">
                Get the best experience with our mobile app. Order food, track delivery,
                and manage your events all in one place.
              </p>
              <div className="flex gap-4">
                <Button variant="outline" className="flex items-center gap-2">
                  <Apple className="w-5 h-5" />
                  App Store
                </Button>
                <Button variant="outline" className="flex items-center gap-2">
                  <PlaySquare className="w-5 h-5" />
                  Play Store
                </Button>
              </div>
            </div>
            <div className="md:w-1/2 relative h-[400px]">
              <Image
                src="https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1000&q=80"
                alt="Mobile App"
                fill
                className="object-contain"
              />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}