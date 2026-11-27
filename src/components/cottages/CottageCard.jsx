import { motion } from "framer-motion";
import { Users, Bed, Home, ArrowRight, ExternalLink } from "lucide-react";
import { images } from "../../utils/images";
import Button from "../ui/Button";

export default function CottageCard({ cottage, index }) {
  return (
    <motion.div
      className="group bg-white rounded-3xl overflow-hidden shadow-luxury hover:shadow-luxury-lg transition-all duration-500 w-full h-full flex flex-col"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.7 }}
      whileHover={{ y: -8 }}
    >
      <div className="relative h-64 md:h-72 overflow-hidden">
        <img
          src={images[cottage.image]}
          alt={cottage.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          loading="lazy"
        />
        {cottage.badge && (
          <span className="absolute top-4 left-4 bg-secondary text-dark text-[10px] font-bold uppercase tracking-wider px-3 py-1.5 rounded-full">
            {cottage.badge}
          </span>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-dark/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>

      <div className="p-6 md:p-8 flex flex-col flex-1">
        <h3 className="font-heading text-2xl md:text-3xl font-semibold text-dark mb-3">
          {cottage.title}
        </h3>

        {cottage.description && (
          <p className="text-text text-sm leading-relaxed mb-6">{cottage.description}</p>
        )}

        <div className="flex flex-wrap items-center gap-5 mb-8 text-sm text-text mt-auto">
          <span className="flex items-center gap-1.5">
            <Users size={16} className="text-secondary" />
            Up to {cottage.guests} Guests
          </span>
          <span className="flex items-center gap-1.5">
            <Bed size={16} className="text-secondary" />
            {cottage.beds} Beds
          </span>
          <span className="flex items-center gap-1.5">
            <Home size={16} className="text-secondary" />
            {cottage.units ? `${cottage.units} Cottages` : cottage.area}
          </span>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <a
            href={cottage.bookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary flex-1 group/btn"
          >
            Book Now
            <ExternalLink size={16} className="transition-transform group-hover/btn:translate-x-0.5" />
          </a>
          <Button href="#contact" variant="outlineDark" size="md" className="flex-1">
            Enquire Now
            <ArrowRight size={16} />
          </Button>
        </div>
      </div>
    </motion.div>
  );
}
