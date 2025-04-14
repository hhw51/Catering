"use client";

import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { FaWhatsapp, FaInstagram } from "react-icons/fa";
import { useState } from "react";

const HeroSection = () => {
  const [open, setOpen] = useState(false);

  return (
    <>
      <section
        className="relative bg-cover bg-center h-[70vh] lg:h-[80vh] overflow-hidden"
        style={{ backgroundImage: "url('/heroo.png')" }}
      >
        <div className="absolute inset-0 bg-black opacity-40"></div>
        <div className="container mx-auto px-4 relative z-10 flex flex-col items-center text-center justify-center h-full">
          <h1 className="mt-24 text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-4 leading-tight sm:leading-snug md:leading-normal">
            Welcome to Fozia&apos;s Kitchen
          </h1>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold text-white mb-6">
            Your Catering Partner for Every Occasion
          </h2>
          <p className="text-base sm:text-lg text-white max-w-3xl mb-6 mx-4 sm:mx-8">
            Bringing authentic flavors and unforgettable experiences to your special moments. From intimate gatherings to grand celebrations, we provide catering tailored to your needs.
          </p>
          <Button
            onClick={() => setOpen(true)}
            className="bg-[#9b1c31] hover:bg-[#7a1e2e] text-white px-8 py-3 mb-8 rounded-full"
          >
            Book Your Event
          </Button>
        </div>
      </section>

      {/* Modal */}
      <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="bg-white rounded-3xl shadow-2xl px-6 py-8 w-full max-w-sm border border-gray-100">
  <DialogHeader>
    <DialogTitle className="text-2xl font-bold text-[#9b1c31] mb-3 tracking-tight">
      Let’s Start Planning <span className="inline-block">🎉</span>
    </DialogTitle>
  </DialogHeader>
  <p className="text-gray-500 text-base mb-6 leading-relaxed">
    Choose a platform to contact our team directly:
  </p>
  <div className="flex justify-center gap-4">
    <a
      href="https://wa.me/+923104755973"
      target="_blank"
      className="flex items-center gap-2 bg-[#25D366] hover:bg-[#1ebc58] text-white font-medium px-5 py-3 rounded-full shadow-lg transition duration-200"
    >
      <FaWhatsapp className="w-5 h-5" />
      WhatsApp
    </a>
    <a
      href="https://www.instagram.com/foziaskitchen2022"
      target="_blank"
      className="flex items-center gap-2 bg-gradient-to-tr from-[#C13584] to-[#e1306c] hover:from-[#a92a68] hover:to-[#c72e60] text-white font-medium px-5 py-3 rounded-full shadow-lg transition duration-200"
    >
      <FaInstagram className="w-5 h-5" />
      Instagram
    </a>
  </div>
</DialogContent>


      </Dialog>
    </>
  );
};

export default HeroSection;
