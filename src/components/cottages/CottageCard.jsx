import { motion } from "framer-motion";
import {
  Users,
  Bed,
  Home,
  ArrowRight,
  ExternalLink,
  Loader2,
} from "lucide-react";
import { images } from "../../utils/images";
import { SITE } from "../../utils/constants";
import { useBooking } from "../../context/BookingContext";
import { buildBookingUrl, formatInr } from "../../utils/bookingApi";
import { handleBookClick, handleWhatsAppClick } from "../../utils/ads";
import Button from "../ui/Button";

export default function CottageCard({ cottage, index }) {
  const { getLiveRoom, loading, checkIn, checkOut, guests } = useBooking();
  const live = getLiveRoom(cottage);
  const bookingUrl = buildBookingUrl({ checkIn, checkOut });

  const enquireMessage = [
    `Hi! I'd like to enquire about ${cottage.title} at Pahadi Sukoon.`,
    checkIn && checkOut ? `Dates: ${checkIn} to ${checkOut}` : null,
    guests ? `Guests: ${guests}` : null,
  ]
    .filter(Boolean)
    .join(" ");

  const whatsappUrl = `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(enquireMessage)}`;

  const priceLabel = live?.priceFrom ? formatInr(live.priceFrom) : null;
  const showLive = Boolean(cottage.roomTypeId);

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

        {showLive && live && !live.soldOut && (
          <span className="absolute top-4 right-4 bg-white/95 text-dark text-[10px] font-bold uppercase tracking-wider px-3 py-1.5 rounded-full shadow-sm">
            {live.available} left
          </span>
        )}
        {showLive && live?.soldOut && (
          <span className="absolute top-4 right-4 bg-dark/90 text-white text-[10px] font-bold uppercase tracking-wider px-3 py-1.5 rounded-full">
            Sold out
          </span>
        )}

        <div className="absolute inset-0 bg-gradient-to-t from-dark/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>

      <div className="p-6 md:p-8 flex flex-col flex-1">
        <h3 className="font-heading text-2xl md:text-3xl font-semibold text-dark mb-3">
          {cottage.title}
        </h3>

        {cottage.description && (
          <p className="text-text text-sm leading-relaxed mb-5">
            {cottage.description}
          </p>
        )}

        {showLive && (
          <div className="mb-5 rounded-2xl bg-background px-4 py-3 border border-gray-100">
            {loading && !live ? (
              <p className="text-sm text-text inline-flex items-center gap-2">
                <Loader2 size={14} className="animate-spin text-secondary" />
                Loading live price…
              </p>
            ) : live?.soldOut ? (
              <p className="text-sm font-medium text-text">
                Not available for selected dates
              </p>
            ) : priceLabel ? (
              <div className="flex flex-wrap items-end justify-between gap-2">
                <div>
                  <p className="text-[10px] uppercase tracking-wider text-text/60 font-semibold">
                    From / night
                  </p>
                  <p className="font-heading text-2xl text-primary font-semibold">
                    {priceLabel}
                  </p>
                  <p className="text-xs text-text/60">Excluding tax · live rate</p>
                </div>
                {live.plans?.[0]?.name ? (
                  <p className="text-xs text-text max-w-[50%] text-right">
                    {live.plans[0].name}
                  </p>
                ) : null}
              </div>
            ) : (
              <p className="text-sm text-text">Check booking engine for rates</p>
            )}
            {live?.highDemand && !live.soldOut ? (
              <p className="mt-2 text-xs font-medium text-amber-700">
                {live.highDemandMessage || "High demand"}
              </p>
            ) : null}
          </div>
        )}

        <div className="flex flex-wrap items-center gap-5 mb-8 text-sm text-text mt-auto">
          <span className="flex items-center gap-1.5">
            <Users size={16} className="text-secondary" />
            Up to {live?.guests || cottage.guests} Guests
          </span>
          <span className="flex items-center gap-1.5">
            <Bed size={16} className="text-secondary" />
            {live?.beds || `${cottage.beds} Beds`}
          </span>
          <span className="flex items-center gap-1.5">
            <Home size={16} className="text-secondary" />
            {cottage.units ? `${cottage.units} Cottages` : cottage.area}
          </span>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <a
            href={bookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => handleBookClick(e, bookingUrl)}
            className="btn-primary flex-1 group/btn"
          >
            {live?.soldOut ? "View Other Dates" : "Book Now"}
            <ExternalLink
              size={16}
              className="transition-transform group-hover/btn:translate-x-0.5"
            />
          </a>
          <Button
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            variant="outlineDark"
            size="md"
            className="flex-1"
            onClick={(e) => handleWhatsAppClick(e, whatsappUrl)}
          >
            Enquire Now
            <ArrowRight size={16} />
          </Button>
        </div>
      </div>
    </motion.div>
  );
}
