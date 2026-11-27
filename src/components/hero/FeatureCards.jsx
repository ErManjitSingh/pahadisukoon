import { motion } from "framer-motion";
import { Mountain, Shield, Coffee, Star } from "lucide-react";
import { HERO_FEATURES } from "../../utils/constants";

const iconMap = {
  mountain: Mountain,
  shield: Shield,
  breakfast: Coffee,
  star: Star,
};

export default function FeatureCards() {
  return (
    <section className="py-16 md:py-20 bg-background">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6">
          {HERO_FEATURES.map((feature, i) => {
            const Icon = iconMap[feature.icon];
            return (
              <motion.div
                key={feature.title}
                className="group bg-white rounded-2xl p-6 md:p-7 shadow-luxury hover:shadow-luxury-lg transition-all duration-500 border border-gray-100/80"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                whileHover={{ y: -6 }}
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-5 group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                  <Icon size={22} className="text-primary group-hover:text-white transition-colors duration-300" />
                </div>
                <h3 className="font-heading text-xl font-semibold text-dark mb-2">{feature.title}</h3>
                <p className="text-sm text-text leading-relaxed">{feature.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
