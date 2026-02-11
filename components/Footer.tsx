import { FaFacebook, FaInstagram, FaWhatsapp } from 'react-icons/fa';

const Footer = () => {
  const brandColor = "#C60151"; // Matching your Navbar and OG Footer

  return (
    <footer className="bg-[#C60151] text-white py-10 mt-auto">
      <div className="container mx-auto px-4">
        <div className="flex flex-col items-center gap-8">
          
          {/* Top Section: Social Media Icons */}
          <div className="flex gap-8 sm:gap-12">
            <a 
              href="https://www.instagram.com/foziaskitchen2022" 
              target="_blank" 
              rel="noopener noreferrer"
              className="hover:scale-110 transition-transform"
            >
              <FaInstagram className="w-8 h-8 text-white" />
            </a>
            <a 
              href="https://www.facebook.com/profile.php?id=100085081560669" 
              target="_blank" 
              rel="noopener noreferrer"
              className="hover:scale-110 transition-transform"
            >
              <FaFacebook className="w-8 h-8 text-white" />
            </a>
            <a 
              href="https://wa.me/+447543763836" 
              target="_blank" 
              rel="noopener noreferrer"
              className="hover:scale-110 transition-transform"
            >
              <FaWhatsapp className="w-8 h-8 text-white" />
            </a>
          </div>

          {/* Middle Section: Legal & Business Info */}
          <div className="max-w-3xl text-center space-y-2 border-t border-white/20 pt-8">
            <p className="text-sm sm:text-base font-medium">
              Fozia&apos;s Kitchen is a trading style of Fozias Kitchen Ltd.
            </p>
            <p className="text-xs sm:text-sm text-white/80 leading-relaxed">
              Company Registered in England. Company Registration Number 17013623. <br className="hidden sm:block" />
              Address: 112 Mosedale Road, Middleton, M24 5QP. | Contact: 07427094260
            </p>
          </div>

          {/* Bottom Section: Copyright */}
          <div className="text-xs text-white/60 uppercase tracking-widest pt-4">
            &copy; {new Date().getFullYear()} Fozia&apos;s Kitchen. All rights reserved.
          </div>

        </div>
      </div>
    </footer>
  );
};

export default Footer;