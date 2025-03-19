import { FaWhatsapp, FaInstagram } from "react-icons/fa";

 const ContactUsFloatingIcons = () => {
  return (
    <div className="fixed right-6 flex flex-col gap-4">
      <a href="https://wa.me/yourwhatsappnumber" target="_blank" className="bg-[#25D366] p-3 rounded-full shadow-lg">
        <FaWhatsapp className="w-7 h-7 text-white" />
      </a>
      <a href="https://www.instagram.com/foziaskitchen2022" target="_blank" className="bg-[#C13584] p-3 rounded-full shadow-lg">
        <FaInstagram className="w-7 h-7 text-white" />
      </a>
    </div>
  );
};
export default  ContactUsFloatingIcons; 