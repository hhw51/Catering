const StatsSection = () => {
    return (
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { number: "10K+", label: "Total customers" },
              { number: "09+", label: "Years of experience" },
              { number: "12K", label: "Total documents" },
              { number: "4.9", label: "Average rating" },
            ].map((stat, index) => (
              <div key={index} className="bg-[#9b1c31] bg-opacity-10 rounded-lg p-6 text-center transform transition-all duration-300 hover:scale-105">
                <h3 className="text-3xl font-bold mb-2 text-[#9b1c31]">{stat.number}</h3>
                <p className="text-gray-600">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  };
  export default StatsSection;