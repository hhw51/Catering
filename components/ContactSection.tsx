import { Button } from "@/components/ui/button";
import Link from "next/link";

const ContactSection = () => {
  return (
    <section className="py-20 bg-[#9b1c31] text-white text-center">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold mb-4">Let Us Cater Your Next Event</h2>
        <p className="text-lg mb-6">
          Ready to take your event to the next level? Our team is here to create an unforgettable culinary experience for your guests.
        </p>
        <Link href="/contact">
          <Button className="bg-white text-[#9b1c31] hover:bg-[#b02a3b] hover:text-white text-xl px-6 py-3 rounded-full transition duration-300">
            Get in Touch
          </Button>
        </Link>
      </div>
    </section>
  );
};

export default ContactSection;
