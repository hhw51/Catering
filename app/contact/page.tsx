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
    phone: "", 
    subject: "",
    message: "",
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handlePhoneChange = (value: string | undefined) => {
    // Optional: Additional layer of protection to manually slice the string if needed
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

    if (!formData.phone) {
      toast({
        title: "Error!",
        description: "Please provide a valid mobile number.",
        variant: "destructive",
      });
      return;
    }

    const validationMap: { [key: string]: number } = {
      "+44": 10,  // UK
      "+353": 9,   // Ireland
      "+33": 9,    // France
      "+49": 11,   // Germany
      "+31": 9,    // Netherlands
      "+32": 9,    // Belgium
      "+34": 9,    // Spain
    };

    const countryCode = Object.keys(validationMap).find(code => formData.phone.startsWith(code));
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
      if (userEnteredDigits.length < 8 || userEnteredDigits.length > 13) {
        toast({
          title: "Invalid Number",
          description: "Please enter a valid length phone number.",
          variant: "destructive",
        });
        return;
      }
    }

    const dynamicValue = 1.0;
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
                  // RESTRICT INPUT LENGTH HERE (Standard UK is +44 + 10 digits = 13 chars)
                  // 15 allows for variations or spaces in other countries
                  maxLength={15} 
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

{/* Contact Information */}
<div className="mt-16 text-center text-gray-800">
          <h3 className="text-2xl font-semibold mb-6">Contact Details</h3>
          
          <div className="space-y-4">
            {/* Phone */}
            <div className="flex items-center justify-center gap-2">
              <span className="text-lg">📞</span>
              <strong>Phone:</strong> 
              <span>+44 7543 763836</span>
              <button 
                onClick={() => copyToClipboard("+447543763836", "Phone")}
                className="ml-2 p-1.5 hover:bg-gray-200 rounded-md transition-colors group"
                title="Copy Phone Number"
              >
                <svg 
                  xmlns="http://www.w3.org/2000/svg" 
                  width="18" 
                  height="18" 
                  viewBox="0 0 24 24" 
                  fill="none" 
                  stroke="currentColor" 
                  strokeWidth="2" 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  className="text-gray-500 group-hover:text-[#C60151]"
                >
                  <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
                  <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
                </svg>
              </button>
            </div>

            {/* Email */}
            <div className="flex items-center justify-center gap-2">
              <span className="text-lg">✉️</span>
              <strong>Email:</strong> 
              <span>orders@foziaskitchen.com</span>
              <button 
                onClick={() => copyToClipboard("orders@foziaskitchen.com", "Email")}
                className="ml-2 p-1.5 hover:bg-gray-200 rounded-md transition-colors group"
                title="Copy Email"
              >
                <svg 
                  xmlns="http://www.w3.org/2000/svg" 
                  width="18" 
                  height="18" 
                  viewBox="0 0 24 24" 
                  fill="none" 
                  stroke="currentColor" 
                  strokeWidth="2" 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  className="text-gray-500 group-hover:text-[#C60151]"
                >
                  <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
                  <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
                </svg>
              </button>
            </div>

            {/* Address */}
            <div className="flex items-center justify-center gap-2">
              <span className="text-lg">🏠</span>
              <strong>Address:</strong> 
              <span className="max-w-[300px] sm:max-w-none text-center">
                112 Mosedale Rd, Middleton, Manchester M24 5QP
              </span>
              <button 
                onClick={() => copyToClipboard("112 Mosedale Rd, Middleton, Manchester M24 5QP, United Kingdom", "Address")}
                className="ml-2 p-1.5 hover:bg-gray-200 rounded-md transition-colors group"
                title="Copy Address"
              >
                <svg 
                  xmlns="http://www.w3.org/2000/svg" 
                  width="18" 
                  height="18" 
                  viewBox="0 0 24 24" 
                  fill="none" 
                  stroke="currentColor" 
                  strokeWidth="2" 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  className="text-gray-500 group-hover:text-[#C60151]"
                >
                  <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
                  <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Google Maps Section */}
        <div className="mt-12">
          <h3 className="text-2xl font-semibold text-center mb-4">Find Us</h3>
          <div className="relative w-full h-64 sm:h-96 overflow-hidden rounded-xl shadow-lg">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2371.3283259974574!2d-2.2036665234976766!3d53.53372296068695!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x487bb0db3e9a7e0d%3A0xc3f1f1d1f1f1f1f1!2s112%20Mosedale%20Rd%2C%20Middleton%2C%20Manchester%20M24%205QP%2C%20UK!5e0!3m2!1sen!2s!4v1700000000000!5m2!1sen!2s"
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