import { FaWhatsapp, FaInstagram } from "react-icons/fa";

const ContactUsFloatingIcons = () => {
  return (
    <div className="fixed bottom-5 right-4 z-40 flex flex-col gap-3">
      <a
        href="https://wa.me/+447543763836"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contact us on WhatsApp"
        className="bg-[#25D366] p-2.5 sm:p-3 rounded-full shadow-lg"
      >
        <FaWhatsapp className="w-6 h-6 sm:w-7 sm:h-7 text-white" />
      </a>
      <a
        href="https://www.instagram.com/foziaskitchen2022"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Follow us on Instagram"
        className="bg-[#C13584] p-2.5 sm:p-3 rounded-full shadow-lg"
      >
        <FaInstagram className="w-6 h-6 sm:w-7 sm:h-7 text-white" />
      </a>
    </div>
  );
};

export default ContactUsFloatingIcons;
