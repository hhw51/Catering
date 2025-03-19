const Services = () => {
    return (
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-[#9b1c31] mb-6">Our Services</h2>
          <p className="text-lg text-gray-600 mb-12">Discover the wide range of catering services we offer for every occasion.</p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { title: "Meal Delivery", description: "Weekly fresh meal deliveries tailored to your needs, with calorie counts." },
              { title: "Event Catering", description: "Specialized catering services for corporate events, weddings, and parties." },
              { title: "Customized Menus", description: "Personalized menu creation based on dietary preferences and requirements." },
            ].map((service, index) => (
              <div key={index} className="bg-[#f9f4f4] p-8 rounded-2xl shadow-lg">
                <h3 className="text-xl font-semibold text-[#9b1c31] mb-4">{service.title}</h3>
                <p className="text-gray-600">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  };
  export default  Services  