import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ZoomIn } from "lucide-react";
import { images } from "../../utils/images";
import SectionHeading from "../ui/SectionHeading";

export default function Gallery() {
  const [lightbox, setLightbox] = useState(null);

  const heights = ["h-72", "h-56", "h-80", "h-64", "h-72", "h-56", "h-80", "h-64", "h-72"];

  useEffect(() => {
    if (lightbox === null) return;

    const handleKey = (e) => {
      if (e.key === "Escape") setLightbox(null);
      if (e.key === "ArrowRight") setLightbox((i) => (i + 1) % images.gallery.length);
      if (e.key === "ArrowLeft") setLightbox((i) => (i - 1 + images.gallery.length) % images.gallery.length);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKey);
    };
  }, [lightbox]);

  return (
    <section id="gallery" className="py-24 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <SectionHeading
          label="Gallery"
          title="A Visual Journey"
          subtitle="Step inside our world of mountain luxury — every frame tells a story of serenity, adventure, and timeless beauty."
        />

        <div className="masonry-grid">
          {images.gallery.map((img, i) => (
            <motion.div
              key={i}
              className={`masonry-item relative rounded-2xl overflow-hidden cursor-pointer group ${heights[i % heights.length]}`}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: (i % 3) * 0.1, duration: 0.6 }}
              onClick={() => setLightbox(i)}
              role="button"
              tabIndex={0}
              aria-label={`View gallery image ${i + 1}`}
              onKeyDown={(e) => e.key === "Enter" && setLightbox(i)}
            >
              <img
                src={img}
                alt={`Pahadi Sukoon gallery ${i + 1}`}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-dark/0 group-hover:bg-dark/30 transition-all duration-300 flex items-center justify-center">
                <ZoomIn
                  size={28}
                  className="text-white opacity-0 group-hover:opacity-100 transition-all duration-300 scale-75 group-hover:scale-100"
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {lightbox !== null && (
          <motion.div
            className="fixed inset-0 z-[200] bg-dark/95 flex items-center justify-center p-4 md:p-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
            role="dialog"
            aria-modal="true"
            aria-label="Image lightbox"
          >
            <button
              className="absolute top-6 right-6 text-white/70 hover:text-white transition-colors z-10"
              onClick={() => setLightbox(null)}
              aria-label="Close lightbox"
            >
              <X size={32} />
            </button>
            <motion.img
              key={lightbox}
              src={images.gallery[lightbox]}
              alt={`Gallery image ${lightbox + 1}`}
              className="max-w-full max-h-[85vh] object-contain rounded-2xl"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
