import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { images } from "../../utils/images";
import { STATS } from "../../utils/constants";
import SectionHeading from "../ui/SectionHeading";
import { StatsRow } from "../ui/AnimatedCounter";
import { slideInLeft, slideInRight } from "../../animations/variants";

export default function About() {
  const [expanded, setExpanded] = useState(false);

  return (
    <section id="about" className="py-24 md:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          <motion.div
            variants={slideInLeft}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
          >
            <SectionHeading
              label="About Us"
              title="Where Nature Meets Modern Eco Luxury"
              subtitle="Nestled in the peaceful hills near McLeod Ganj, Dharamshala, Pahadi Sukoon is more than just a place to stay — it is an experience of tranquility, sustainability, and timeless design."
              align="left"
            />
            <p className="text-text leading-relaxed mb-6 -mt-8">
              Our cottages are inspired by modern Russian architectural style, thoughtfully combined with
              the traditional wisdom of Indian mud house construction. This unique fusion brings together
              strong, elegant design with eco-friendly living.
            </p>

            <AnimatePresence initial={false}>
              {expanded && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.4, ease: "easeInOut" }}
                  className="overflow-hidden"
                >
                  <p className="text-text leading-relaxed mb-6">
                    Built using fly ash bricks, modern Indian mud plaster, Vedic eco plaster, organic cow dung
                    paint, and sustainably finished pine wood, every cottage offers a healthy, chemical-free
                    environment that remains naturally comfortable in every season.
                  </p>
                  <p className="text-text leading-relaxed mb-6">
                    Wake up to breathtaking panoramic mountain views, the soothing sound of a flowing river,
                    fresh Himalayan air, and the songs of birds. Step onto your private balcony, sip a cup of
                    tea, and experience the peace that can only be found away from the noise and crowds of the
                    city.
                  </p>
                  <p className="text-text leading-relaxed mb-6">
                    At Pahadi Sukoon, luxury is not about excess — it is about comfort, authenticity, and a
                    deep connection with nature. Every space has been thoughtfully designed to provide warmth,
                    privacy, and unforgettable views while preserving the beauty of the surrounding landscape.
                  </p>
                  <h3 className="font-heading text-xl md:text-2xl text-primary mb-4">Why Stay At Pahadi Sukoon?</h3>
                  <ul className="list-disc pl-5 text-text leading-relaxed space-y-2 mb-8">
                    <li>Unique Russian-style modern architectural cottages with Indian eco construction techniques</li>
                    <li>Healthy natural interiors using modern mud plaster and organic cow dung paint</li>
                    <li>Eco-friendly materials for a breathable and chemical-free living space</li>
                    <li>Spectacular mountain, valley, and river views from every cottage</li>
                    <li>Peaceful location surrounded by nature, far from city traffic and noise</li>
                    <li>Private balconies to enjoy sunrise, sunset, and star-filled nights</li>
                  </ul>
                  <h3 className="font-heading text-xl md:text-2xl text-primary mb-3">A Taste Of The Himalayas</h3>
                  <p className="text-text leading-relaxed mb-6">
                    Our restaurant celebrates fresh, wholesome food prepared with care. Enjoy delicious
                    Himachali specialties alongside Indian, Continental, and international dishes while dining
                    with spectacular mountain views.
                  </p>
                  <h3 className="font-heading text-xl md:text-2xl text-primary mb-3">Experience Slow Living</h3>
                  <p className="text-text leading-relaxed mb-2">
                    Whether you are planning a romantic getaway, a family holiday, a work-from-the-mountains
                    escape, or simply a peaceful retreat, Pahadi Sukoon invites you to slow down, breathe deeply,
                    and reconnect with nature.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>

            <button
              type="button"
              onClick={() => setExpanded(!expanded)}
              className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-secondary transition-colors mt-2"
              aria-expanded={expanded}
            >
              {expanded ? "Read Less" : "Read More"}
              <ChevronDown
                size={16}
                className={`transition-transform duration-300 ${expanded ? "rotate-180" : ""}`}
              />
            </button>
          </motion.div>

          <motion.div
            className="relative lg:sticky lg:top-28"
            variants={slideInRight}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
          >
            <div className="relative rounded-3xl overflow-hidden shadow-luxury-lg">
              <img
                src={images.about}
                alt="Pahadi Sukoon cottage with panoramic mountain views"
                className="w-full h-[450px] md:h-[550px] object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark/30 to-transparent pointer-events-none" />
            </div>
            <div className="absolute bottom-4 left-4 md:left-6 bg-white rounded-2xl shadow-luxury p-5 md:p-6 hidden md:block">
              <p className="font-heading text-3xl font-semibold text-primary">Pahadi Sukoon</p>
              <p className="text-sm text-text mt-1">Where Russian Design Meets Indian Eco Living</p>
            </div>
          </motion.div>
        </div>

        <div className="mt-24 pt-16 border-t border-gray-200/60">
          <StatsRow stats={STATS} />
        </div>
      </div>
    </section>
  );
}
