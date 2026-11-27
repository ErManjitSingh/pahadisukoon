import { motion } from "framer-motion";
import {
  Wifi, Plane, BellRing, Car, Users, Coffee,
  TreePine, UtensilsCrossed, Home,
} from "lucide-react";
import { AMENITIES } from "../../utils/constants";
import SectionHeading from "../ui/SectionHeading";
import { staggerContainer, fadeInUp } from "../../animations/variants";

const iconMap = {
  wifi: Wifi,
  shuttle: Plane,
  service: BellRing,
  parking: Car,
  family: Users,
  breakfast: Coffee,
  garden: TreePine,
  restaurant: UtensilsCrossed,
  balcony: Home,
};

export default function Amenities() {
  return (
    <section id="amenities" className="py-24 md:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <SectionHeading
          label="Amenities"
          title="Every Detail, Considered"
          subtitle="From free WiFi and parking to complimentary buffet breakfast and airport shuttle — every detail for a comfortable mountain stay."
        />

        <motion.div
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 md:gap-5"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
        >
          {AMENITIES.map((amenity) => {
            const Icon = iconMap[amenity.icon];
            return (
              <motion.div
                key={amenity.label}
                variants={fadeInUp}
                className="group flex flex-col items-center text-center p-6 md:p-8 bg-white rounded-2xl shadow-luxury hover:shadow-luxury-lg transition-all duration-300 hover:-translate-y-1"
              >
                <div className="w-14 h-14 rounded-2xl bg-primary/8 flex items-center justify-center mb-4 group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                  <Icon size={24} className="text-primary group-hover:text-white transition-colors duration-300" />
                </div>
                <span className="text-sm font-medium text-dark">{amenity.label}</span>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
