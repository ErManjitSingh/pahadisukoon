import { motion } from "framer-motion";
import { Clock } from "lucide-react";
import { EXPERIENCES } from "../../utils/constants";
import { images } from "../../utils/images";
import SectionHeading from "../ui/SectionHeading";

export default function Experiences() {
  return (
    <section className="py-24 md:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <SectionHeading
          label="Experiences"
          title="Curated Mountain Adventures"
          subtitle="Beyond the cottage walls, a world of curated experiences awaits — from Triund treks to bonfire nights under a canopy of stars."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 md:gap-6">
          {EXPERIENCES.map((exp, i) => (
            <motion.div
              key={exp.title}
              className="group relative rounded-2xl overflow-hidden shadow-luxury hover:shadow-luxury-lg"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.6 }}
              whileHover={{ y: -6 }}
            >
              <div className="relative h-56 overflow-hidden">
                <img
                  src={images.experiences[exp.image]}
                  alt={exp.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark/90 via-dark/30 to-transparent" />
              </div>

              <div className="absolute bottom-0 left-0 right-0 p-5">
                <div className="flex items-center gap-1.5 text-secondary text-xs font-medium mb-2">
                  <Clock size={12} />
                  {exp.duration}
                </div>
                <h3 className="font-heading text-xl text-white font-semibold mb-2">{exp.title}</h3>
                <p className="text-white/70 text-sm leading-relaxed line-clamp-2 md:opacity-0 md:max-h-0 md:group-hover:opacity-100 md:group-hover:max-h-20 overflow-hidden transition-all duration-300">
                  {exp.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
