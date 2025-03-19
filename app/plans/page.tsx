import { Button } from "@/components/ui/button";

const Plans = () => {
    return (
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-[#9b1c31] mb-6">Our Catering Plans</h2>
          <p className="text-lg text-gray-600 mb-12">Choose a plan that fits your needs. Flexible options for weekly and event-based catering.</p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { title: "Weekly Plan", price: "2000", description: "Includes daily fresh meals delivered to your door." },
              { title: "Monthly Plan", price: "6000", description: "All weekly plan benefits plus priority support and special event catering." },
              { title: "Event Catering", price: "Custom", description: "Customized catering for corporate events, weddings, and more." },
            ].map((plan, index) => (
              <div key={index} className="bg-[#f9f4f4] p-8 rounded-2xl shadow-lg">
                <h3 className="text-xl font-semibold text-[#9b1c31] mb-4">{plan.title}</h3>
                <p className="text-2xl font-bold text-[#9b1c31] mb-4">PKR {plan.price}</p>
                <p className="text-gray-600 mb-6">{plan.description}</p>
                <Button className="bg-[#9b1c31] hover:bg-[#7a0d22] text-white w-full">
                  Choose Plan
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  };
  export default Plans;