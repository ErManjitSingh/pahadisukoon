import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { TESTIMONIALS } from "../../utils/constants";
import SectionHeading from "../ui/SectionHeading";
import "swiper/css";
import "swiper/css/pagination";

function GuestAvatar({ name }) {
  const initials = name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center ring-2 ring-secondary/30 flex-shrink-0">
      <span className="text-primary font-semibold text-sm">{initials}</span>
    </div>
  );
}

export default function Testimonials() {
  return (
    <section id="reviews" className="py-24 md:py-32 bg-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-secondary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-primary/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-5 md:px-8 relative">
        <SectionHeading
          label="Guest Reviews"
          title="Stories From Our Guests"
          subtitle="Don't just take our word for it - hear from travelers who've experienced the magic of Pahadi Sukoon firsthand."
        />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <Swiper
            modules={[Pagination, Autoplay]}
            spaceBetween={24}
            slidesPerView={1}
            pagination={{ clickable: true }}
            autoplay={{ delay: 5000, disableOnInteraction: false }}
            breakpoints={{
              768: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
            className="pb-14"
          >
            {TESTIMONIALS.map((review, i) => (
              <SwiperSlide key={i}>
                <div className="glass-white rounded-3xl p-7 md:p-8 shadow-luxury h-full flex flex-col border border-gray-100/80">
                  <Quote size={28} className="text-secondary/40 mb-4" />
                  <p className="text-text leading-relaxed flex-grow mb-6 text-sm md:text-base">
                    "{review.text}"
                  </p>
                  <div className="flex items-center gap-4 pt-4 border-t border-gray-100">
                    <GuestAvatar name={review.name} />
                    <div>
                      <p className="font-semibold text-dark text-sm">{review.name}</p>
                      <p className="text-xs text-text">{review.location}</p>
                    </div>
                    <div className="ml-auto flex gap-0.5">
                      {Array.from({ length: review.rating }).map((_, j) => (
                        <Star key={j} size={14} className="text-secondary fill-secondary" />
                      ))}
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </motion.div>
      </div>
    </section>
  );
}
