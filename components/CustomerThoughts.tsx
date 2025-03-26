import { Star } from "lucide-react";

const CustomerThoughts = () => {
  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-12 text-[#9b1c31]">Customer Thoughts</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
         
            <div className="bg-white rounded-lg p-6 shadow-lg transform transition-all duration-300 hover:scale-105 hover:shadow-lg hover:border-[#9b1c31]">
              <div className="flex items-center mb-4">
                <div>
                  <h4 className="font-semibold text-[#9b1c31]">Daniela Biro</h4>
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                    ))}
                  </div>
                </div>
              </div>
              <p className="text-gray-600">
              The food was absolutely delicious, a lot of flavour and clearly made with fresh ingredients. The portion sizes were generous. Great value for the money and quality.
Highly recommend!</p>
            </div>
            <div className="bg-white rounded-lg p-6 shadow-lg transform transition-all duration-300 hover:scale-105 hover:shadow-lg hover:border-[#9b1c31]">
              <div className="flex items-center mb-4">
                <div>
                  <h4 className="font-semibold text-[#9b1c31]">Bienhameen</h4>
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                    ))}
                  </div>
                </div>
              </div>
              <p className="text-gray-600">
              Fozias Kitchen provided a fantastic service to our corporate event. The food was delicious and the service was exceptional. I would definitely recommend and if I could give 10/10 then I would.</p>
            </div>
            <div className="bg-white rounded-lg p-6 shadow-lg transform transition-all duration-300 hover:scale-105 hover:shadow-lg hover:border-[#9b1c31]">
              <div className="flex items-center mb-4">
                <div>
                  <h4 className="font-semibold text-[#9b1c31]">uzair warriach</h4>
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                    ))}
                  </div>
                </div>
              </div>
              <p className="text-gray-600">
              I had wonderful experience, they are giving best taste.              </p>
            </div>
          
        </div>
      </div>
    </section>
  );
};
export default CustomerThoughts;