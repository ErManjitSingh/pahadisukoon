import { motion } from "framer-motion";
import { FaWhatsapp } from "react-icons/fa";
import { SITE } from "../../utils/constants";

export default function WhatsAppFloat() {
  return (
    <a
      href={`https://wa.me/${SITE.whatsapp}?text=Hi! I'd like to book a stay at Pahadi Sukoon.`}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-[#25D366] text-white rounded-full shadow-luxury-lg flex items-center justify-center hover:scale-105 transition-transform duration-300"
      aria-label="Chat on WhatsApp"
    >
      <FaWhatsapp size={28} />
    </a>
  );
}
