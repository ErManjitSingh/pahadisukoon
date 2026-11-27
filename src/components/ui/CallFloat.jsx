import { motion } from "framer-motion";
import { Phone } from "lucide-react";
import { SITE } from "../../utils/constants";
import { handleCallClick } from "../../utils/ads";

export default function CallFloat() {
  const tel = SITE.phone.replace(/\s+/g, "");
  const telUrl = `tel:${tel}`;

  return (
    <motion.a
      href={telUrl}
      onClick={(e) => handleCallClick(e, telUrl)}
      className="fixed bottom-24 right-6 z-50 w-14 h-14 bg-primary text-white rounded-full shadow-luxury-lg flex items-center justify-center hover:scale-105 transition-transform duration-300"
      aria-label={`Call ${SITE.name}`}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.4 }}
    >
      <Phone size={24} />
    </motion.a>
  );
}
