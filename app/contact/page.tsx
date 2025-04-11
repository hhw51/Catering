"use client";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast"; // Using the custom toast hook

const ContactPage = () => {
  const { toast } = useToast(); // Destructure toast from the custom hook

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleTextAreaChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Use the toast function to show a success message
    toast({
      title: "Success!",
      description: "Your message has been sent successfully.",
      variant: "default", // You can change this to 'destructive' for errors
    });
    setFormData({ name: "", email: "", subject: "", message: "" }); // Clear form after submission
  };

  return (
    <div className="py-16 bg-gray-50">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl font-bold text-center text-[#9b1c31] mb-8">Contact Us</h2>
        <p className="text-lg text-center text-gray-600 mb-8">
          We’d love to hear from you! Reach out to us with any inquiries, feedback, or to plan your next event.
        </p>

        {/* Contact Form */}
        <div className="max-w-2xl mx-auto bg-white p-8 rounded-xl shadow-xl">
          <form onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div>
                <label htmlFor="name" className="block text-lg text-gray-800 mb-2">
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  className="w-full p-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#9b1c31] transition duration-300"
                  placeholder="Your Name"
                  required
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-lg text-gray-800 mb-2">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="w-full p-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#9b1c31] transition duration-300"
                  placeholder="Your Email"
                  required
                />
              </div>
            </div>

            <div className="mb-6">
              <label htmlFor="subject" className="block text-lg text-gray-800 mb-2">
                Subject
              </label>
              <input
                type="text"
                id="subject"
                name="subject"
                value={formData.subject}
                onChange={handleInputChange}
                className="w-full p-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#9b1c31] transition duration-300"
                placeholder="Subject"
                required
              />
            </div>

            <div className="mb-6">
              <label htmlFor="message" className="block text-lg text-gray-800 mb-2">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleTextAreaChange}
                rows={6}
                className="w-full p-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#9b1c31] transition duration-300"
                placeholder="Your Message"
                required
              ></textarea>
            </div>

            <div className="text-center">
              <Button className="bg-[#9b1c31] text-white hover:bg-[#7a1e2e] px-6 py-3 rounded-full transition duration-300">
                Send Message
              </Button>
            </div>
          </form>
        </div>

        {/* Contact Information */}
        <div className="mt-12 text-center text-gray-800">
          <h3 className="text-2xl font-semibold mb-4">Our Contact Info</h3>
          <p className="mb-2">📞 Phone: +1 234 567 890</p>
          <p className="mb-2">✉️ Email: info@foziaskitchen.com</p>
          <p className="mb-2">🏠 Address: 123 Catering Lane, City, Country</p>
        </div>

        {/* Google Maps Section */}
        <div className="mt-12">
          <h3 className="text-2xl font-semibold text-center mb-4">Find Us</h3>
          <div className="relative h-64 w-full mb-8">
            <iframe
              src="https://maps.app.goo.gl/1D8bpXmhcc9UTz8KA"
              width="100%"
              height="100%"
              frameBorder="0"
              style={{ border: 0 }}
            //   allowFullScreen=""
              aria-hidden="false"
            //   tabIndex="0"
            ></iframe>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
