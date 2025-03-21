import { Star } from "lucide-react";

const CustomerThoughts = () => {
  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-12 text-[#9b1c31]">Customer Thoughts</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[1, 2, 3].map((_, index) => (
            <div key={index} className="bg-white rounded-lg p-6 shadow-lg transform transition-all duration-300 hover:scale-105 hover:shadow-lg hover:border-[#9b1c31]">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 rounded-full bg-gray-200 mr-4"></div>
                <div>
                  <h4 className="font-semibold text-[#9b1c31]">John Doe</h4>
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                    ))}
                  </div>
                </div>
              </div>
              <p className="text-gray-600">
                &quot;The food quality and service were exceptional. Everything was perfectly prepared and the staff was professional and attentive.&quot;
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
export default CustomerThoughts;