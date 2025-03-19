import Image from "next/image";

const PlanEventSection = () => {
  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-12 text-[#9b1c31]">Plan Event With Us</h2>
        <div className="grid grid-cols-1 text-center md:grid-cols-3 gap-8">
          {[
            {
              title: "Corporate Events",
              image: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?ixlib=rb-4.0.3&auto=format&fit=crop&w=2340&q=80",
            },
            {
              title: "Wedding Ceremonies",
              image: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?ixlib=rb-4.0.3&auto=format&fit=crop&w=2340&q=80",
            },
            {
              title: "Social Gatherings",
              image: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?ixlib=rb-4.0.3&auto=format&fit=crop&w=2340&q=80",
            },
          ].map((event, index) => (
            <div key={index} className="relative h-64 rounded-lg overflow-hidden group transform transition-all duration-300 hover:scale-105">
              <Image src={event.image} alt={event.title} fill className="object-cover" />
              <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center">
                <h3 className="text-white text-2xl font-semibold">{event.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
export default PlanEventSection;