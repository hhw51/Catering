"use client";

import Link from "next/link";
import { useState, useEffect, useRef } from "react";
import { ChevronDown, ChevronUp, Menu, X } from "lucide-react";

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMobileDropdownOpen1, setIsMobileDropdownOpen1] = useState(false);
  const [isMobileDropdownOpen2, setIsMobileDropdownOpen2] = useState(false);
  const menuRef = useRef<HTMLDivElement | null>(null);

  const [scrolling, setScrolling] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolling(true);
      } else {
        setScrolling(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        menuRef.current &&
        !menuRef.current.contains(event.target as Node) &&
        !(event.target as Element).closest('button[aria-label="Toggle mobile menu"]')
      ) {
        setIsMobileMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // Hover event handlers for Services dropdown
  const handleServicesHover = () => {
    setIsMobileDropdownOpen1(true);
  };

  const handleServicesLeave = () => {
    setIsMobileDropdownOpen1(false);
  };

  return (
    <nav className="bg-white shadow-md py-2 lg:py-4 fixed top-0 left-0 right-0 z-50 w-full">
      <div className="container mx-auto px-4">
        {/* Desktop Layout */}
        <div
          className={`hidden lg:flex lg:items-center transition-all duration-300 ${
            scrolling ? "lg:h-16" : "lg:flex-col lg:h-auto"
          }`}
        >
          <div
            className={`flex items-center space-x-4 ${
              scrolling ? "mr-8" : "justify-center mb-2 w-full"
            } transition-all duration-300`}
          >
            {/* Logo */}
            <img
              src="/logo.jpg"
              alt="Logo"
              className={`transition-all duration-300 ${scrolling ? "w-16 h-16" : "w-16 h-16"}`}
            />

            {/* Brand Name */}
            <div
              className={`font-semibold text-[#9b1c31] transition-all duration-300 ${
                scrolling ? "text-2xl" : "text-3xl"
              }`}
            >
              <Link href="/">Fozia&apos;s Kitchen</Link>
            </div>
          </div>

          {/* Navigation Links (Desktop) */}
          <div className={`flex items-center space-x-6 ${scrolling ? "ml-6" : "justify-center w-full"}`}>
            {/* Services with hover dropdown */}
            <div
              className="relative group"
              onMouseEnter={handleServicesHover}
              onMouseLeave={handleServicesLeave}
            >
              <Link href="/services" className="hover:text-[#9b1c31] focus:outline-none">
                Services
              </Link>
              {isMobileDropdownOpen1 && (
                <div className="absolute left-0 mt-2 w-48 bg-white shadow-lg rounded-lg z-50">
                  <Link href="/services" className="block px-4 py-2 hover:bg-gray-100">
                    Corporate Delivery
                  </Link>

                  <Link href="/services" className="block px-4 py-2 hover:bg-gray-100">
                    Breakfast Catering
                  </Link>

                  <Link href="/services" className="block px-4 py-2 hover:bg-gray-100">
                    Corporate Events
                  </Link>

                  <Link href="/services" className="block px-4 py-2 hover:bg-gray-100">
                    Graduation & Communion Catering
                  </Link>

                  <Link href="/services" className="block px-4 py-2 hover:bg-gray-100">
                    Picnics & Outdoor Events
                  </Link>

                  <Link href="/services" className="block px-4 py-2 hover:bg-gray-100">
                    Seasonal & Company Wide Events
                  </Link>

                  <Link href="/services" className="block px-4 py-2 hover:bg-gray-100">
                    Special Events (Upscale)
                  </Link>

                  <Link href="/services" className="block px-4 py-2 hover:bg-gray-100">
                    Parties at Home (Social Events)
                  </Link>

                  <Link href="/services" className="block px-4 py-2 hover:bg-gray-100">
                    Holiday Catering & Events
                  </Link>

                  <Link href="/services" className="block px-4 py-2 hover:bg-gray-100">
                    Thanksgiving Catering
                  </Link>
                </div>
              )}
            </div>

            <div className="relative group">
              <Link href="/reviews" className="hover:text-[#9b1c31] focus:outline-none">
                Testimonials and Reviews
              </Link>
              <div className="absolute left-0 mt-2 w-48 bg-white shadow-lg rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 ease-in-out z-50">
                <Link href="/all_reviews" className="block px-4 py-2 hover:bg-gray-100">
                  The People&apos;s Word
                </Link>
                <Link href="/experience" className="block px-4 py-2 hover:bg-gray-100">
                  Rate Your Experience
                </Link>
              </div>
            </div>

            <Link href="/menu" className="hover:text-[#9b1c31]">
              Menu
            </Link>
            <Link href="/contact" className="hover:text-[#9b1c31]">
              Contact
            </Link>
            <Link href="/about" className="hover:text-[#9b1c31]">
              About Us
            </Link>
          </div>
        </div>

        {/* Mobile Menu Button (Visible on small and medium screens) */}
        <div className="lg:hidden flex justify-between items-center">
          {/* Logo and Text for Mobile */}
          <div className="flex items-center space-x-4">
            <img src="/logo.jpg" alt="Logo" className="w-12 h-12" />
            <div className="text-xl font-semibold text-[#9b1c31]">
              <Link href="/">Fozia&apos;s Kitchen</Link>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="text-[#9b1c31] focus:outline-none"
            aria-label="Toggle mobile menu"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Sidebar - Opens from Right */}
      {isMobileMenuOpen && <div className="fixed inset-0 bg-black bg-opacity-50 z-40" aria-hidden="true" />}

      <div
        className={`fixed top-0 right-0 h-full bg-white shadow-lg z-50 transition-transform duration-300 ease-in-out transform ${
          isMobileMenuOpen ? "translate-x-0" : "translate-x-full"
        } w-[280px] md:w-[320px]`}
        ref={menuRef}
      >
        <div className="p-4 border-b">
          <div className="flex justify-between items-center">
            <div className="text-xl font-semibold text-[#9b1c31]">Menu</div>
            <button
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-[#9b1c31] focus:outline-none"
              aria-label="Close mobile menu"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>

        <div className="flex flex-col p-4 space-y-4 overflow-y-auto" style={{ maxHeight: "80vh" }}>
          {/* Sidebar Content */}
          <Link href="/" className="py-2 hover:text-[#9b1c31]" onClick={() => setIsMobileMenuOpen(false)}>
            Home
          </Link>

          <div className="py-2">
            <div className="flex items-center justify-between">
              <Link href="/services" onClick={() => setIsMobileMenuOpen(false)} className="mr-2">
                Services
              </Link>

              <button
                className="flex items-center w-40 h-10 hover:text-[#9b1c31] focus:outline-none"
                onClick={() => setIsMobileDropdownOpen1(!isMobileDropdownOpen1)}
                aria-expanded={isMobileDropdownOpen1}
              >
                {isMobileDropdownOpen1 ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
              </button>
            </div>

            {isMobileDropdownOpen1 && (
              <div className="mt-2 ml-4 space-y-2">
                <Link href="/services" className="block py-2 hover:text-[#9b1c31]" onClick={() => setIsMobileMenuOpen(false)}>
                  Corporate Delivery
                </Link>
                <Link href="/services" className="block py-2 hover:text-[#9b1c31]" onClick={() => setIsMobileMenuOpen(false)}>
                  Breakfast Catering
                </Link>
                <Link href="/services" className="block py-2 hover:text-[#9b1c31]" onClick={() => setIsMobileMenuOpen(false)}>
                  Corporate Events
                </Link>
                <Link href="/services" className="block py-2 hover:text-[#9b1c31]" onClick={() => setIsMobileMenuOpen(false)}>
                  Graduation & Communion Catering
                </Link>
                <Link href="/services" className="block py-2 hover:text-[#9b1c31]" onClick={() => setIsMobileMenuOpen(false)}>
                  Picnics & Outdoor Events
                </Link>
                <Link href="/services" className="block py-2 hover:text-[#9b1c31]" onClick={() => setIsMobileMenuOpen(false)}>
                  Seasonal & Company Wide Events
                </Link>
                <Link href="/services" className="block py-2 hover:text-[#9b1c31]" onClick={() => setIsMobileMenuOpen(false)}>
                  Special Events (Upscale)
                </Link>
                <Link href="/services" className="block py-2 hover:text-[#9b1c31]" onClick={() => setIsMobileMenuOpen(false)}>
                  Parties at Home (Social Events)
                </Link>
                <Link href="/services" className="block py-2 hover:text-[#9b1c31]" onClick={() => setIsMobileMenuOpen(false)}>
                  Holiday Catering & Events
                </Link>
              </div>
            )}
          </div>

          <div className="py-2">
            <div className="flex items-center justify-between">
              <Link href="/reviews" onClick={() => setIsMobileMenuOpen(false)} className="mr-2">
                Testimonials and Reviews
              </Link>

              <button
                className="flex items-center w-40 h-10 hover:text-[#9b1c31] focus:outline-none"
                onClick={() => setIsMobileDropdownOpen2(!isMobileDropdownOpen2)}
                aria-expanded={isMobileDropdownOpen2}
              >
                {isMobileDropdownOpen2 ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
              </button>
            </div>

            {isMobileDropdownOpen2 && (
              <div className="mt-2 ml-4 space-y-2">
                <Link href="/all_reviews" className="block py-2 hover:text-[#9b1c31]" onClick={() => setIsMobileMenuOpen(false)}>
                  The People&apos;s Word
                </Link>
                <Link href="/experience" className="block py-2 hover:text-[#9b1c31]" onClick={() => setIsMobileMenuOpen(false)}>
                  Rate your Experience
                </Link>
              </div>
            )}
          </div>

          <Link href="/menu" className="py-2 hover:text-[#9b1c31]" onClick={() => setIsMobileMenuOpen(false)}>
            Menu
          </Link>

          <Link href="/contact" className="py-2 hover:text-[#9b1c31]" onClick={() => setIsMobileMenuOpen(false)}>
            Contact
          </Link>

          <Link href="/about" className="block py-2 hover:text-[#9b1c31]" onClick={() => setIsMobileMenuOpen(false)}>
            About Us
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
