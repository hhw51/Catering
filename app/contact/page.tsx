"use client";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import PhoneInput from 'react-phone-number-input';
import 'react-phone-number-input/style.css';

const ContactPage = () => {
  const { toast } = useToast();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "", // This will store the full E.164 formatted number (e.g., +447427094260)
    subject: "",
    message: "",
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handlePhoneChange = (value: string | undefined) => {
    setFormData({ ...formData, phone: value || "" });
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
        window.location.assign(url);
      }
    };
    if ((window as any).gtag) {
      (window as any).gtag('event', 'conversion', {
        'send_to': 'AW-16963721105/jd4MCL7lkrsaEJGv95g_',
        'event_callback': callback,
      });
    }
    return false;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // 1. Mandatory check
    if (!formData.phone) {
      toast({
        title: "Error!",
        description: "Please provide a valid mobile number.",
        variant: "destructive",
      });
      return;
    }

    // 2. Validation Map: Country Code -> Expected digits AFTER the code
    const validationMap: { [key: string]: number } = {
      "+44": 10,  // UK
      "+353": 9,   // Ireland
      "+33": 9,    // France
      "+49": 11,   // Germany
      "+31": 9,    // Netherlands
      "+32": 9,    // Belgium
      "+34": 9,    // Spain
    };

    // Find which country code was used
    const countryCode = Object.keys(validationMap).find(code => formData.phone.startsWith(code));
    
    // Extract only the digits entered by the user (excluding the country code)
    const userEnteredDigits = formData.phone.replace(countryCode || '', '').replace(/\D/g, '');

    if (countryCode) {
      const expectedLength = validationMap[countryCode];
      if (userEnteredDigits.length !== expectedLength) {
        toast({
          title: "Invalid Number",
          description: `For ${countryCode}, expected ${expectedLength} digits. You entered ${userEnteredDigits.length}.`,
          variant: "destructive",
        });
        return;
      }
    } else {
      // Fallback for other countries: enforce a reasonable minimum
      if (userEnteredDigits.length < 8) {
        toast({
          title: "Invalid Number",
          description: "The phone number entered is too short.",
          variant: "destructive",
        });
        return;
      }
    }

    const dynamicValue = 1.0;

    // Trigger Google Ads Conversion
    if ((window as any).gtag) {
      (window as any).gtag('event', 'conversion', {
        send_to: 'AW-16963721105/jd4MCL7lkrsaEJGv95g_',
        value: dynamicValue,
        currency: 'GBP',
      });
      gtag_report_conversion();
    }

    try {
      const response = await fetch("/api/send-contact-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!response.ok) throw new Error("Failed to send message");

      toast({
        title: "Success!",
        description: "Your message has been sent successfully.",
        variant: "success",
      });

      setFormData({ name: "", email: "", phone: "", subject: "", message: "" });
    } catch (error) {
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

        <div className="max-w-4xl mx-auto bg-white p-10 rounded-2xl shadow-2xl border border-gray-100">
          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                <input
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  type="text"
                  placeholder="John Doe"
                  className="w-full p-4 rounded-lg border border-gray-300 focus:ring-[#C60151] focus:border-[#C60151] transition shadow-sm outline-none"
                  required
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                <input
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  type="email"
                  placeholder="you@example.com"
                  className="w-full p-4 rounded-lg border border-gray-300 focus:ring-[#C60151] focus:border-[#C60151] transition shadow-sm outline-none"
                  required
                />
              </div>
            </div>

            <div className="flex flex-col">
              <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">
                Mobile Number (Mandatory)
              </label>
              <div className="phone-input-container">
                <PhoneInput
                  international
                  defaultCountry="GB"
                  value={formData.phone}
                  onChange={handlePhoneChange}
                  className="w-full p-2 rounded-lg border border-gray-300 bg-white focus-within:ring-2 focus-within:ring-[#C60151] transition shadow-sm"
                  required
                />
              </div>
              <style jsx global>{`
                .PhoneInputInput {
                  outline: none;
                  border: none;
                  padding: 0.5rem;
                  font-size: 1rem;
                  width: 100%;
                }
                .PhoneInputCountry {
                  padding-left: 0.5rem;
                }
              `}</style>
            </div>

            <div>
              <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-1">Subject</label>
              <input
                id="subject"
                name="subject"
                value={formData.subject}
                onChange={handleInputChange}
                type="text"
                placeholder="Event Inquiry / Feedback"
                className="w-full p-4 rounded-lg border border-gray-300 focus:ring-[#C60151] focus:border-[#C60151] transition shadow-sm outline-none"
                required
              />
            </div>

            <div>
              <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">Message</label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleTextAreaChange}
                rows={6}
                placeholder="Tell us about your event or ask a question..."
                className="w-full p-4 rounded-lg border border-gray-300 focus:ring-[#C60151] focus:border-[#C60151] transition shadow-sm resize-none outline-none"
                required
              ></textarea>
            </div>

            <div className="text-center">
              <Button type="submit" className="bg-[#C60151] hover:bg-[#7a1e2e] text-white px-8 py-3 rounded-full transition duration-300">
                Send Message
              </Button>
            </div>
          </form>
        </div>

        {/* Contact Details Section */}
        <div className="mt-16 text-center text-gray-800">
          <h3 className="text-2xl font-semibold mb-4">Contact Details</h3>
          <p className="mb-3">
            📞 <strong>Phone:</strong> +447543763836{" "}
            <button onClick={() => copyToClipboard("+447543763836", "Phone")} className="ml-1 text-[#C60151]">
              <img src="https://img.icons8.com/ios/50/000000/copy.png" alt="Copy" style={{ width: '20px', verticalAlign: 'middle' }} />
            </button>
          </p>
          <p className="mb-3">
            ✉️ <strong>Email:</strong> orders@foziaskitchen.com{" "}
            <button onClick={() => copyToClipboard("orders@foziaskitchen.com", "Email")} className="ml-1 text-[#C60151]">
              <img src="https://img.icons8.com/ios/50/000000/copy.png" alt="Copy" style={{ width: '20px', verticalAlign: 'middle' }} />
            </button>
          </p>
          <p className="mb-3">
            🏠 <strong>Address:</strong> 112 Mosedale Rd, Middleton, Manchester M24 5QP, United Kingdom{" "}
            <button onClick={() => copyToClipboard("112 Mosedale Rd...", "Address")} className="ml-1 text-[#C60151]">
              <img src="https://img.icons8.com/ios/50/000000/copy.png" alt="Copy" style={{ width: '20px', verticalAlign: 'middle' }} />
            </button>
          </p>
        </div>

        {/* Google Maps Section */}
        <div className="mt-12">
          <h3 className="text-2xl font-semibold text-center mb-4">Find Us</h3>
          <div className="relative w-full h-64 sm:h-96 overflow-hidden rounded-xl shadow-lg">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2371.4398144216345!2d-2.1818276!3d53.532356!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x487bb081045f442b%3A0xc023d8495a43587b!2s112%20Mosedale%20Rd%2C%20Middleton%2C%20Manchester%20M24%205QP!5e0!3m2!1sen!2suk!4v1715000000000!5m2!1sen!2suk"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;