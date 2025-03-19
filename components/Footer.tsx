import { FaFacebook, FaInstagram, FaWhatsapp } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-[#9b1c31] text-white py-4 mt-auto">
      <div className="container mx-auto flex flex-col sm:flex-row justify-center items-center sm:gap-12 gap-6">
        {/* Social Media Icons */}
        <div className="flex gap-6 sm:gap-12">
          <a href="https://www.instagram.com/foziaskitchen2022" target="_blank" rel="noopener noreferrer">
            <FaInstagram className="w-8 h-8 text-white" />
          </a>
          <a href="https://www.facebook.com/foziaskitchen" target="_blank" rel="noopener noreferrer">
            <FaFacebook className="w-8 h-8 text-white" />
          </a>
          <a href="https://wa.me/yourwhatsappnumber" target="_blank" rel="noopener noreferrer">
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