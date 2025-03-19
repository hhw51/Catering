import { Star } from "lucide-react";

const Testimonials = () => {
  return (
    <section className="py-20 bg-[#f9f4f4]">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-3xl font-bold text-[#9b1c31] mb-6">Customer Testimonials</h2>
        <p className="text-lg text-gray-600 mb-12">Here&apos;s what our happy customers say about us.</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { name: "John Doe", rating: 5, feedback: "Amazing food! The delivery was quick, and the quality was top-notch." },
            { name: "Jane Smith", rating: 4.8, feedback: "Great service! Everything arrived fresh and warm, and the taste was phenomenal." },
            { name: "Michael Brown", rating: 5, feedback: "Best catering service I've used. Highly recommend for corporate events." },
          ].map((testimonial, index) => (
            <div key={index} className="bg-white p-6 rounded-xl shadow-lg">
              <div className="flex justify-center mb-4">
                <div className="w-12 h-12 rounded-full bg-gray-300 mr-4"></div>
                <div>
                  <h4 className="font-semibold">{testimonial.name}</h4>
                  <div className="flex items-center">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className={`w-5 h-5 ${i < testimonial.rating ? 'text-yellow-400' : 'text-gray-300'}`} />
                    ))}
                  </div>
                </div>
              </div>
              <p className="text-gray-600">{testimonial.feedback}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
export default Testimonials;