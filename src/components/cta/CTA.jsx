import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { images } from "../../utils/images";
import { SITE } from "../../utils/constants";
import { handleBookClick } from "../../utils/ads";
import Button from "../ui/Button";

export default function CTA() {
  return (
    <section className="relative py-28 md:py-36 overflow-hidden">
      <div className="absolute inset-0 bg-dark" />
      <div
        className="absolute inset-0 opacity-25 bg-cover bg-center"
        style={{ backgroundImage: `url(${images.cta})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-dark via-dark/95 to-dark/80" />

      <div className="relative max-w-4xl mx-auto px-5 md:px-8 text-center">
        <motion.p
          className="text-secondary text-xs font-semibold tracking-[0.3em] uppercase mb-6"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Your Mountain Awaits
        </motion.p>

        <motion.h2
          className="font-heading text-4xl md:text-5xl lg:text-6xl font-medium text-white leading-tight mb-6"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
        >
          Ready For Your
          <br />
          <span className="italic font-light text-gradient-gold">Mountain Escape?</span>
        </motion.h2>

        <motion.p
          className="text-white/60 text-base md:text-lg mb-10 max-w-xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          Book your family room with balcony in Village Heeru, McLeod Ganj — reserve your stay today.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
        >
          <Button
            href={SITE.bookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            variant="secondary"
            size="lg"
            className="group"
            onClick={(e) => handleBookClick(e, SITE.bookingUrl)}
          >
            Book Now
            <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
