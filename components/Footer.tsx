import { FaFacebook, FaInstagram, FaWhatsapp } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-[#C60151] text-white py-4">
      <div className="container mx-auto flex flex-col sm:flex-row justify-between items-center sm:gap-12 gap-6">
        {/* Social Media Icons */}
        <div className="flex gap-6 sm:gap-12">


          <a href="https://www.instagram.com/foziaskitchen2022" target="_blank" rel="noopener noreferrer">
            <FaInstagram className="w-8 h-8 text-white" />
          </a>
          <a href="https://www.facebook.com/profile.php?id=100085081560669" target="_blank" rel="noopener noreferrer">
            <FaFacebook className="w-8 h-8 text-white" />
          </a>
          <a href="https://wa.me/+447543763836" target="_blank" rel="noopener noreferrer">
            <FaWhatsapp className="w-8 h-8 text-white" />
          </a>
        </div>
        {/* Copyright Text */}
        <p className="text-white mt-4 sm:mt-0 text-center sm:text-left">
          &copy; 2025 Fozia&apos;s Kitchen. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
