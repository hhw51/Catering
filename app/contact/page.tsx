"use client";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";

const ContactPage = () => {
  const { toast } = useToast();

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
        variant: "success",
      });
    });
  };
  const gtag_report_conversion = (url?: string) => {
    const callback = function () {
      if (typeof url !== 'undefined') {
        window.location.assign(url); // Use .assign to navigate
      }
    };
    (window as any).gtag('event', 'conversion', {
      'send_to': 'AW-16963721105/jd4MCL7lkrsaEJGv95g_', // Your conversion label (retrieved from Google Ads)
      'event_callback': callback,
    });
    return false;
  };
  

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Define dynamic conversion value (if needed)
    const dynamicValue = 1.0;  // You can dynamically set this value based on your logic

    // Trigger the Google Ads Conversion Event on form submission
    if ((window as any).gtag) {
      (window as any).gtag('event', 'conversion', {
        send_to: 'AW-16963721105/jd4MCL7lkrsaEJGv95g_', // Conversion label from Google Ads
        value: dynamicValue,  // Conversion value
        currency: 'GBP',  // Currency (set to GBP as per your setup)
      });

      // Call the conversion report function
      gtag_report_conversion();
    }

    // Call the API to send the form data
    try {
      const response = await fetch("/api/send-contact-email", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error("Failed to send message");
      }

      // Toast success message
      toast({
        title: "Success!",
        description: "Your message has been sent successfully.",
        variant: "success",
      });

      // Clear the form after successful submission
      setFormData({ name: "", email: "", subject: "", message: "" });
    } catch (error) {
      // Toast error message if something goes wrong
      toast({
        title: "Error!",
        description: "Failed to send your message, please try again later.",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="py-20 bg-gray-100">
      <div className="container mx-auto px-6">
        <h2 className="lg:mt-24 mt-8 text-4xl font-extrabold text-center text-[#C60151] mb-4">Let’s Talk</h2>
        <p className="text-md sm:text-lg text-center text-gray-600 mb-12">
          Reach out with questions, requests or feedback — we’d love to hear from you.
        </p>

        {/* Contact Form */}
        <div className="max-w-4xl mx-auto bg-white p-10 rounded-2xl shadow-2xl border border-gray-100">
          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                  Full Name
                </label>
                <input
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  type="text"
                  placeholder="John Doe"
                  className="w-full p-4 rounded-lg border border-gray-300 focus:ring-[#9b1c31] focus:border-[#9b1c31] transition shadow-sm"
                  required
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                  Email Address
                </label>
                <input
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  type="email"
                  placeholder="you@example.com"
                  className="w-full p-4 rounded-lg border border-gray-300 focus:ring-[#9b1c31] focus:border-[#9b1c31] transition shadow-sm"
                  required
                />
              </div>
            </div>

            <div>
              <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-1">
                Subject
              </label>
              <input
                id="subject"
                name="subject"
                value={formData.subject}
                onChange={handleInputChange}
                type="text"
                placeholder="Event Inquiry / Feedback"
                className="w-full p-4 rounded-lg border border-gray-300 focus:ring-[#9b1c31] focus:border-[#9b1c31] transition shadow-sm"
                required
              />
            </div>

            <div>
              <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleTextAreaChange}
                rows={6}
                placeholder="Tell us about your event or ask a question..."
                className="w-full p-4 rounded-lg border border-gray-300 focus:ring-[#9b1c31] focus:border-[#9b1c31] transition shadow-sm resize-none"
                required
              ></textarea>
            </div>

            <div className="text-center">
              <Button className="bg-[#C60151] hover:bg-[#7a1e2e] text-white px-8 py-3 rounded-full transition duration-300">
                Send Message
              </Button>
            </div>
          </form>
        </div>

        {/* Contact Information */}
        <div className="mt-16 text-center text-gray-800">
          <h3 className="text-2xl font-semibold mb-4">Contact Details</h3>
          <p className="mb-3">
            📞 <strong>Phone:</strong> +447543763836{" "}
            <button
              onClick={() => copyToClipboard("+447543763836", "Phone")}
              className="ml-1 text-[#9b1c31] hover:text-[#7a1e2e]"
            >
              <img
                src="https://img.icons8.com/ios/50/000000/copy.png"
                alt="Copy Icon"
                style={{ width: '20px', height: '20px', verticalAlign: 'middle' }}
              />
            </button>
          </p>
          <p className="mb-3">
            ✉️ <strong>Email:</strong> orders@foziaskitchen.com{" "}
            <button
              onClick={() => copyToClipboard("orders@foziaskitchen.com", "Email")}
              className="ml-1 text-[#9b1c31] hover:text-[#7a1e2e]"
            >
              <img
                src="https://img.icons8.com/ios/50/000000/copy.png"
                alt="Copy Icon"
                style={{ width: '20px', height: '20px', verticalAlign: 'middle' }}
              />
            </button>
          </p>
          <p className="mb-3">
            🏠 <strong>Address:</strong> 112 Mosedale Rd, Middleton, Manchester M24 5QP, United Kingdom{" "}
            <button
              onClick={() =>
                copyToClipboard("112 Mosedale Rd, Middleton, Manchester M24 5QP, United Kingdom", "Address")
              }
              className="ml-1 text-[#9b1c31] hover:text-[#7a1e2e]"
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
          <div className="relative w-full h-64 sm:h-96 overflow-hidden rounded-xl shadow-lg">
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
