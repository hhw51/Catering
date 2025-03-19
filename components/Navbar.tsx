"use client"

import Link from "next/link"
import { useState, useEffect, useRef } from "react"
import { ChevronDown, ChevronUp, Menu, X } from "lucide-react"

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isMobileDropdownOpen1, setIsMobileDropdownOpen1] = useState(false)
  const [isMobileDropdownOpen2, setIsMobileDropdownOpen2] = useState(false)
  const menuRef = useRef<HTMLDivElement | null>(null)

  // Close mobile menu if clicked outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        menuRef.current &&
        !menuRef.current.contains(event.target as Node) &&
        !(event.target as Element).closest('button[aria-label="Toggle mobile menu"]')
      ) {
        setIsMobileMenuOpen(false)
      }
    }

    document.addEventListener("mousedown", handleClickOutside)
    return () => {
      document.removeEventListener("mousedown", handleClickOutside)
    }
  }, [])

  return (
    <nav className="bg-white shadow-md py-4">
      <div className="container mx-auto px-4 flex justify-between items-center">
        {/* Brand Name */}
        <div className="text-xl font-semibold text-[#9b1c31]">
          <Link href="/">Fozia&apos;s Kitchen</Link>
        </div>

        {/* Navigation Links (Desktop) - Only visible on large screens */}
        <div className="hidden lg:flex items-center space-x-6">
          {/* services with hover dropdown */}
          <div className="relative group">
            <Link href="/services" className="hover:text-[#9b1c31] focus:outline-none">
              Services
            </Link>
            <div className="absolute left-0 mt-2 w-48 bg-white shadow-lg rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 ease-in-out z-50">
              <Link href="/about" className="block px-4 py-2 hover:bg-gray-100">
                About Us
              </Link>
              <Link href="/pricing" className="block px-4 py-2 hover:bg-gray-100">
                Pricing
              </Link>
              <Link href="/contact" className="block px-4 py-2 hover:bg-gray-100">
                Contact Us
              </Link>
            </div>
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
        </div>

        {/* Mobile Menu Button (Visible on small and medium screens) */}
        <div className="lg:hidden">
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="text-[#9b1c31] focus:outline-none"
            aria-label="Toggle mobile menu"
          >
            <Menu className="w-6 h-6" />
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
        <div className="flex justify-end p-4">
          <button
            onClick={() => setIsMobileMenuOpen(false)}
            className="text-[#9b1c31] focus:outline-none"
            aria-label="Close mobile menu"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="flex flex-col p-4 space-y-4">
          {/* Sidebar Content */}
          <Link href="/" className="py-2 hover:text-[#9b1c31]" onClick={() => setIsMobileMenuOpen(false)}>
            Home
          </Link>

          <div className="py-2">
            <div className="flex items-center justify-between">
              {/* services Link */}
              <Link href="/services" onClick={() => setIsMobileMenuOpen(false)} className="mr-2">Services</Link>

              {/* Chevron Button for Dropdown */}
              <button
                className="flex items-center  w-40 h-10 hover:text-[#9b1c31] focus:outline-none"
                onClick={() => setIsMobileDropdownOpen1(!isMobileDropdownOpen1)}
                aria-expanded={isMobileDropdownOpen1}
              >
                {isMobileDropdownOpen1 ? (
                  <ChevronUp className="w-4 h-4" />
                ) : (
                  <ChevronDown className="w-4 h-4" />
                )}
              </button>
            </div>

            {/* Dropdown Menu */}
            {isMobileDropdownOpen1 && (
              <div className="mt-2 ml-4 space-y-2">
                <Link
                  href="/about"
                  className="block py-2 hover:text-[#9b1c31]"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  About Us
                </Link>
                <Link
                  href="/pricing"
                  className="block py-2 hover:text-[#9b1c31]"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Pricing
                </Link>
                <Link
                  href="/contact"
                  className="block py-2 hover:text-[#9b1c31]"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Contact Us
                </Link>
              </div>
            )}
          </div>
          <div className="py-2">
            <div className="flex items-center justify-between">
              {/* services Link */}
              <Link href="/reviews" onClick={() => setIsMobileMenuOpen(false)} className="mr-2">Testimonials and Reviews</Link>

              {/* Chevron Button for Dropdown */}
              <button
                className="flex items-center  w-40 h-10 hover:text-[#9b1c31] focus:outline-none"
                onClick={() => setIsMobileDropdownOpen2(!isMobileDropdownOpen2)}
                aria-expanded={isMobileDropdownOpen2}
              >
                {isMobileDropdownOpen2 ? (
                  <ChevronUp className="w-4 h-4" />
                ) : (
                  <ChevronDown className="w-4 h-4" />
                )}
              </button>
            </div>

            {/* Dropdown Menu */}
            {isMobileDropdownOpen2 && (
              <div className="mt-2 ml-4 space-y-2">
                <Link
                  href="/all_reviews"
                  className="block py-2 hover:text-[#9b1c31]"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  The People&apos;s Word
                      </Link>
                <Link
                  href="/experience"
                  className="block py-2 hover:text-[#9b1c31]"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Rate your Experience
                </Link>
                <Link
                  href="/contact"
                  className="block py-2 hover:text-[#9b1c31]"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Contact Us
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
        </div>
      </div>
    </nav>
  )
}

export default Navbar

