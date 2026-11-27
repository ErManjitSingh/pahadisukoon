import { motion } from "framer-motion";
import { MapPin, Navigation } from "lucide-react";
import { ATTRACTIONS, SITE } from "../../utils/constants";
import { images } from "../../utils/images";
import SectionHeading from "../ui/SectionHeading";

export default function NearbyAttractions() {
  const mapEmbed = `https://maps.google.com/maps?q=${SITE.mapLat},${SITE.mapLng}&z=14&output=embed`;

  return (
    <section className="py-24 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <SectionHeading
          label="Explore Nearby"
          title="Discover McLeod Ganj"
          subtitle="Located in Village Heeru near Triund Camp — close to McLeod Ganj's best treks, temples, and mountain attractions."
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          <div className="space-y-4">
            {ATTRACTIONS.map((attraction, i) => (
              <motion.div
                key={attraction.name}
                className="group flex gap-5 p-5 md:p-6 bg-background rounded-2xl hover:shadow-luxury transition-all duration-300 hover:-translate-y-0.5"
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <div className="w-20 h-20 rounded-xl overflow-hidden flex-shrink-0">
                  <img
                    src={images.attractions[i]}
                    alt={attraction.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    loading="lazy"
                  />
                </div>
                <div className="flex-grow">
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="font-heading text-lg font-semibold text-dark">{attraction.name}</h3>
                    <span className="flex items-center gap-1 text-xs font-semibold text-secondary">
                      <Navigation size={12} />
                      {attraction.distance}
                    </span>
                  </div>
                  <p className="text-sm text-text leading-relaxed">{attraction.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            className="relative rounded-3xl overflow-hidden shadow-luxury-lg h-[400px] lg:h-auto min-h-[400px]"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <iframe
              title="Pahadi Sukoon Location"
              src={mapEmbed}
              className="absolute inset-0 w-full h-full border-0 grayscale-[30%] contrast-[1.1]"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <div className="absolute bottom-4 left-4 right-4 glass-white rounded-xl p-4 flex items-center gap-3">
              <MapPin size={20} className="text-primary flex-shrink-0" />
              <div>
                <p className="text-sm font-semibold text-dark">{SITE.name}</p>
                <p className="text-xs text-text">{SITE.shortAddress}</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
