import { Star } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

const CustomerThoughts = () => {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-12 text-[#C60151]">Customer Thoughts</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[  
            { name: "Daniela Biro", review: "The food was absolutely delicious, a lot of flavor and clearly made with fresh ingredients. Highly recommend!", rating: 5 },
            { name: "Bienhameen", review: "Fozia's Kitchen provided a fantastic service to our corporate event. The food was delicious and the service was exceptional.", rating: 5 },
            { name: "Uzair Warriach", review: "I had a wonderful experience, they are giving the best taste.", rating: 5 }
          ].map((item, index) => (
            <div key={index} className="bg-white rounded-lg p-6 shadow-lg transform transition-all duration-300 hover:scale-105 hover:shadow-lg hover:border-[#9b1c31]">
              <div className="flex items-center mb-4">
                <h4 className="font-semibold text-[#9b1c31]">{item.name}</h4>
                <div className="flex ml-2">
                  {[...Array(item.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-yellow-400" />
                  ))}
                </div>
              </div>
              <p className="text-gray-600">{item.review}</p>
            </div>
          ))}
        </div>
        <div className="text-center mt-8">
          <Link href="/reviews">
            <Button className="bg-[#C60151] text-white hover:bg-[#7a1e2e] px-6 py-3 rounded-full transition duration-300">
              Read More Reviews
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default CustomerThoughts;
