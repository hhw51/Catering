"use client"
import Link from 'next/link';
import { useState } from 'react';

const Navbar = () => {
  return (
    <nav className="bg-white shadow-md py-4">
      <div className="container mx-auto px-4 flex justify-between items-center">
        {/* Brand Name */}
        <div className="text-xl font-semibold text-[#9b1c31]">
          <Link href="/">Fozia&apos;s Kitchen</Link>
        </div>

        {/* Navigation Links */}
        <div className="flex space-x-6">

          {/* Services Dropdown Menu */}
          <div className="relative group ">
            <button className="hover:text-[#9b1c31] focus:outline-none">
              Services
            </button>
            <div className="absolute left-0 mt-2 w-48 bg-white shadow-lg rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 ease-in-out">
              <Link href="/about" className="block px-4 py-2 hover:bg-gray-100">About Us</Link>
              <Link href="/pricing" className="block px-4 py-2 hover:bg-gray-100">Pricing</Link>
              <Link href="/contact" className="block px-4 py-2 hover:bg-gray-100">Contact Us</Link>
            </div>
          </div>

          <Link href="/menu" className="hover:text-[#9b1c31]">Menu</Link>
          <Link href="/contact" className="hover:text-[#9b1c31]">Contact</Link>
        </div>
      </div>
    </nav>
  );
};
export default Navbar;