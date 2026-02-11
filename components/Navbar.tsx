"use client";

import Link from "next/link";
import { useState, useEffect, useRef } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [isMobileServicesOpen, setIsMobileServicesOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement | null>(null);
  const [scrolling, setScrolling] = useState(false);

  // Brand color from your globals.css
  const brandRed = "#9b1c31"; 

  const services = [
    "Corporate Delivery", "Breakfast Catering", "Corporate Events",
    "Graduation & Communion Catering", "Picnics & Outdoor Events",
    "Seasonal & Company Wide Events", "Special Events (Upscale)",
    "Parties at Home (Social Events)", "Holiday Catering & Events",
    "Thanksgiving Catering"
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolling(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node) && 
          !(event.target as Element).closest('button[aria-label="Toggle mobile menu"]')) {
        setIsMobileMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <nav className="bg-white shadow-md py-2 lg:py-4 fixed top-0 left-0 right-0 z-50 w-full transition-all duration-300">
      <div className="container mx-auto px-4">
        
        {/* Desktop Layout */}
        <div className={`hidden lg:flex lg:items-center transition-all duration-300 ${scrolling ? "lg:h-16" : "lg:flex-col lg:h-auto"}`}>
          
          {/* Logo & Brand Section */}
          <div className={`flex items-center space-x-4 ${scrolling ? "mr-8" : "justify-center mb-2 w-full"} transition-all duration-300`}>
            <img 
              src="/logoo.PNG" 
              alt="Logo" 
              className={`transition-all duration-300 ${scrolling ? "w-12 h-12" : "w-16 h-16"}`} 
            />
            <div 
              className="font-semibold transition-all duration-300" 
              style={{ color: brandRed, fontSize: scrolling ? "1.5rem" : "1.875rem" }}
            >
              <Link href="/">Fozia&apos;s Kitchen</Link>
            </div>
          </div>

          {/* Navigation Links */}
          <div className={`flex items-center space-x-6 ${scrolling ? "ml-6" : "justify-center w-full"}`}>
            
            {/* Desktop Services Dropdown */}
            <div 
              className="relative py-2" 
              onMouseEnter={() => setActiveDropdown("services")}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <Link 
                href="/services" 
                className="hover:opacity-80 flex items-center gap-1 font-medium text-gray-800 transition-colors"
                style={{ color: activeDropdown === 'services' ? brandRed : '' }}
              >
                Services <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${activeDropdown === 'services' ? 'rotate-180' : ''}`} />
              </Link>

              <AnimatePresence>
                {activeDropdown === "services" && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute left-0 top-full pt-2 w-64 z-50"
                  >
                    <div className="bg-white shadow-2xl rounded-lg border border-gray-100 py-3">
                      {services.map((service) => (
                        <Link 
                          key={service}
                          href="/services" 
                          className="block px-5 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                          onMouseEnter={(e) => (e.currentTarget.style.color = brandRed)}
                          onMouseLeave={(e) => (e.currentTarget.style.color = "")}
                        >
                          {service}
                        </Link>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <Link href="/reviews" className="hover:text-[#9b1c31] font-medium text-gray-800 transition-colors">Reviews</Link>
            <Link href="/gallery" className="hover:text-[#9b1c31] font-medium text-gray-800 transition-colors">Gallery</Link>
            <Link href="/menu" className="hover:text-[#9b1c31] font-medium text-gray-800 transition-colors">Menu</Link>
            <Link href="/contact" className="hover:text-[#9b1c31] font-medium text-gray-800 transition-colors">Contact</Link>
            <Link href="/about" className="hover:text-[#9b1c31] font-medium text-gray-800 transition-colors">About Us</Link>
          </div>
        </div>

        {/* Mobile Layout Header */}
        <div className="lg:hidden flex justify-between items-center">
          <div className="flex items-center space-x-3">
            <img src="/logoo.PNG" alt="Logo" className="w-12 h-12" />
            <div className="text-xl font-semibold" style={{ color: brandRed }}>
              <Link href="/">Fozia&apos;s Kitchen</Link>
            </div>
          </div>
          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} 
            className="focus:outline-none" 
            style={{ color: brandRed }}
            aria-label="Toggle mobile menu"
          >
            {isMobileMenuOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
          </button>
        </div>
      </div>

      {/* Mobile Sidebar (Slide-over) */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              exit={{ opacity: 0 }} 
              onClick={() => setIsMobileMenuOpen(false)} 
              className="fixed inset-0 bg-black/40 z-40 backdrop-blur-sm" 
            />
            <motion.div 
              initial={{ x: "100%" }} 
              animate={{ x: 0 }} 
              exit={{ x: "100%" }} 
              transition={{ type: "spring", damping: 25, stiffness: 200 }} 
              ref={menuRef} 
              className="fixed top-0 right-0 h-full w-[280px] bg-white z-50 shadow-xl flex flex-col"
            >
              <div className="p-5 border-b flex justify-between items-center">
                <span className="font-bold text-lg" style={{ color: brandRed }}>Menu</span>
                <button onClick={() => setIsMobileMenuOpen(false)}><X className="w-6 h-6" style={{ color: brandRed }} /></button>
              </div>

              <div className="p-5 flex flex-col space-y-4 overflow-y-auto">
                <Link href="/" className="text-lg font-medium" onClick={() => setIsMobileMenuOpen(false)}>Home</Link>
                
                {/* Mobile Services Collapsible */}
                <div className="space-y-2">
                  <button 
                    className="flex w-full justify-between items-center py-2 text-lg font-medium" 
                    onClick={() => setIsMobileServicesOpen(!isMobileServicesOpen)}
                  >
                    <span>Services</span>
                    <ChevronDown className={`w-5 h-5 transition-transform ${isMobileServicesOpen ? 'rotate-180' : ''}`} style={{ color: brandRed }} />
                  </button>
                  {isMobileServicesOpen && (
                    <div className="pl-4 space-y-3 border-l-2 border-gray-100">
                      {services.map(s => (
                        <Link key={s} href="/services" className="block text-gray-600 text-sm active:text-[#9b1c31]" onClick={() => setIsMobileMenuOpen(false)}>{s}</Link>
                      ))}
                    </div>
                  )}
                </div>

                <Link href="/reviews" className="text-lg font-medium" onClick={() => setIsMobileMenuOpen(false)}>Reviews</Link>
                <Link href="/gallery" className="text-lg font-medium" onClick={() => setIsMobileMenuOpen(false)}>Gallery</Link>
                <Link href="/menu" className="text-lg font-medium" onClick={() => setIsMobileMenuOpen(false)}>Menu</Link>
                <Link href="/contact" className="text-lg font-medium" onClick={() => setIsMobileMenuOpen(false)}>Contact</Link>
                <Link href="/about" className="text-lg font-medium" onClick={() => setIsMobileMenuOpen(false)}>About Us</Link>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;