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
  const copyToClipboard = (text: string, detail: string) => {
    navigator.clipboard.writeText(text).then(() => {
      toast({
        title: "Copied!",
        description: `${detail} copied successfully.`,
        variant: "success", // You can adjust the variant if needed
      });
    });
  };
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Success!",
      description: "Your message has been sent successfully.",
      variant: "success", // Use the success variant here
    });
    setFormData({ name: "", email: "", subject: "", message: "" }); // Clear form after submission
  };
  

  return (
    <div className="py-16 bg-gray-50">
      <div className="container mx-auto px-6">
      <h2 className="lg:mt-24 mt-8 text-3xl font-bold text-center text-[#9b1c31] mb-8">Contact Us</h2>
        <p className="text-lg text-center text-gray-600 mb-12">
          We’d love to hear from you! Reach out to us with any inquiries, feedback, or to plan your next event.
        </p>

        {/* Contact Form */}
        <div className="max-w-3xl mx-auto bg-white p-10 rounded-xl shadow-xl">
          <form onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mb-8">
              <div>
                <label htmlFor="name" className="text-lg text-gray-800 mb-2">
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
                <label htmlFor="email" className="text-lg text-gray-800 mb-2">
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

            <div className="mb-8">
              <label htmlFor="subject" className="text-lg text-gray-800 mb-2">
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

            <div className="mb-8">
              <label htmlFor="message" className="text-lg text-gray-800 mb-2">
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
              <Button className="bg-[#9b1c31] text-white hover:bg-[#7a1e2e] px-8 py-3 rounded-full transition duration-300">
                Send Message
              </Button>
            </div>
          </form>
        </div>

        {/* Contact Information */}
        <div className="mt-12 text-center text-gray-800">
          <h3 className="text-2xl font-semibold mb-4">Our Contact Info</h3>
          <p className="mb-2">
            📞 Phone: +447543763836
            <button
              className="ml-2 text-[#9b1c31] hover:text-[#7a1e2e]"
              onClick={() => copyToClipboard("+447543763836", "Phone")}
            >
              <img
                src="https://img.icons8.com/ios/50/000000/copy.png" 
                alt="Copy Icon" 
                style={{ width: '20px', height: '20px', verticalAlign: 'middle' }}
              />
            </button>
          </p>
          <p className="mb-2">
            ✉️ Email: orders@foziaskitchen.com
            <button
              className="ml-2 text-[#9b1c31] hover:text-[#7a1e2e]"
              onClick={() => copyToClipboard("orders@foziaskitchen.com", "Email")}
            >
              <img
                src="https://img.icons8.com/ios/50/000000/copy.png" 
                alt="Copy Icon" 
                style={{ width: '20px', height: '20px', verticalAlign: 'middle' }}
              />
            </button>
          </p>
          <p className="mb-2">
            🏠 Address: 112 Mosedale Rd, Middleton, Manchester M24 5QP, United Kingdom
            <button
              className="ml-2 text-[#9b1c31] hover:text-[#7a1e2e]"
              onClick={() => copyToClipboard("112 Mosedale Rd, Middleton, Manchester M24 5QP, United Kingdom", "Address")}
            >
              <img
                src="https://img.icons8.com/ios/50/000000/copy.png" 
                alt="Copy Icon" 
                style={{ width: '20px', height: '20px', verticalAlign: 'middle' }}
              />
            </button>
          </p>
        </div>

{/* Google Maps Section */}
<div className="mt-12">
  <h3 className="text-2xl font-semibold text-center mb-4">Find Us</h3>
  <div className="relative w-full h-64 sm:h-96 mb-8">
    <iframe
      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2369.770421729771!2d-2.2116954!3d53.5618656!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x487bbb710e922b0d%3A0x118b6874e6beacde!2sFozia&#39;s%20Kitchen!5e0!3m2!1sen!2s!4v1744365921030!5m2!1sen!2s"
      width="100%"
      height="100%"
      frameBorder="0"
      style={{ border: 0 }}
      allowFullScreen={true}  
      aria-hidden="false"
      tabIndex={0}  
    ></iframe>
  </div>
</div>

      </div>
    </div>
  );
};

export default ContactPage;
