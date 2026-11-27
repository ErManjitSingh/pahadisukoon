import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { images } from "../../utils/images";
import { SITE } from "../../utils/constants";
import { handleBookClick } from "../../utils/ads";
import Button from "../ui/Button";
import WeatherWidget from "../ui/WeatherWidget";
import { heroTextReveal } from "../../animations/variants";

const SLIDE_MS = 6000;

export default function Hero() {
  const slides = images.heroSlides;
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (slides.length < 2) return undefined;
    const id = setInterval(() => {
      setActive((i) => (i + 1) % slides.length);
    }, SLIDE_MS);
    return () => clearInterval(id);
  }, [slides.length]);

  return (
    <section id="home" className="relative min-h-[100svh]">
      <div className="absolute inset-0 overflow-hidden" role="img" aria-label="Pahadi Sukoon exterior mountain resort">
        <AnimatePresence mode="sync">
          {slides.map((src, i) =>
            i === active ? (
              <motion.div
                key={src}
                className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                style={{ backgroundImage: `url(${src})` }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1.2, ease: "easeInOut" }}
              />
            ) : null
          )}
        </AnimatePresence>
        {/* Preload both exterior banner images */}
        {slides.map((src) => (
          <img key={`preload-${src}`} src={src} alt="" className="hidden" loading="eager" />
        ))}
      </div>

      <div className="absolute inset-0 bg-gradient-to-r from-[#17241D]/88 via-[#17241D]/50 to-[#17241D]/20 pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#17241D]/75 via-transparent to-[#17241D]/30 pointer-events-none" />

      <div className="absolute top-36 right-6 md:right-12 z-10 hidden md:block">
        <WeatherWidget />
      </div>

      <div className="relative z-10 flex flex-col justify-center min-h-[100svh] max-w-7xl mx-auto px-5 md:px-8 pt-36 pb-32">
        <div className="max-w-2xl">
          <motion.p
            className="text-secondary text-xs md:text-sm font-semibold tracking-[0.3em] uppercase mb-6"
            variants={heroTextReveal}
            initial="hidden"
            animate="visible"
            custom={0}
          >
            Escape • Relax • Reconnect
          </motion.p>

          <motion.h1
            className="font-heading text-5xl md:text-6xl lg:text-7xl xl:text-[5.5rem] font-medium !text-white leading-[1.05] mb-6"
            variants={heroTextReveal}
            initial="hidden"
            animate="visible"
            custom={1}
          >
            A Peaceful Stay
            <br />
            <span className="italic font-light text-white/90">Surrounded by Nature</span>
          </motion.h1>

          <motion.p
            className="text-white/75 text-base md:text-lg leading-relaxed mb-10 max-w-lg"
            variants={heroTextReveal}
            initial="hidden"
            animate="visible"
            custom={2}
          >
            Experience comfort and tranquility in our luxury A-frame cottage in Village Heeru,
            McLeod Ganj — surrounded by breathtaking Dhauladhar mountains and peaceful forests.
          </motion.p>

          <motion.div
            className="flex flex-wrap gap-4"
            variants={heroTextReveal}
            initial="hidden"
            animate="visible"
            custom={3}
          >
            <Button href="#cottages" variant="secondary" size="lg">
              View Cottages
            </Button>
            <Button
              href={SITE.bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              variant="outline"
              size="lg"
              onClick={(e) => handleBookClick(e, SITE.bookingUrl)}
            >
              Book Now
            </Button>
          </motion.div>
        </div>
      </div>

      {slides.length > 1 && (
        <div className="absolute bottom-24 left-1/2 -translate-x-1/2 z-10 flex gap-2">
          {slides.map((_, i) => (
            <button
              key={i}
              type="button"
              aria-label={`Show banner image ${i + 1}`}
              onClick={() => setActive(i)}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                i === active ? "w-8 bg-secondary" : "w-1.5 bg-white/40 hover:bg-white/70"
              }`}
            />
          ))}
        </div>
      )}

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 hidden md:flex flex-col items-center gap-2">
        <span className="text-white/50 text-[10px] tracking-[0.3em] uppercase">Scroll</span>
        <ChevronDown size={20} className="text-white/50 animate-bounce" />
      </div>
    </section>
  );
}
