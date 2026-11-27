import { useState } from "react";
import { motion } from "framer-motion";
import { Calendar, Users, ArrowRight } from "lucide-react";
import { SITE } from "../../utils/constants";
import Button from "../ui/Button";

function getDefaultDates() {
  const checkin = new Date();
  checkin.setDate(checkin.getDate() + 1);
  const checkout = new Date();
  checkout.setDate(checkout.getDate() + 2);
  return {
    checkin: checkin.toISOString().split("T")[0],
    checkout: checkout.toISOString().split("T")[0],
  };
}

function buildBookingUrl() {
  return SITE.bookingUrl;
}

export default function FloatingBooking() {
  const defaults = getDefaultDates();
  const [checkin, setCheckin] = useState(defaults.checkin);
  const [checkout, setCheckout] = useState(defaults.checkout);
  const [guests, setGuests] = useState("2");

  const bookingUrl = buildBookingUrl();

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.5, ease: "easeOut" }}
    >
      <div className="bg-white rounded-[25px] shadow-luxury-lg p-6 md:p-8 border border-gray-100">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-5 md:gap-6 items-end">
          <div className="space-y-2">
            <label htmlFor="checkin" className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-text/70">
              <Calendar size={14} className="text-secondary" />
              Check In
            </label>
            <input
              id="checkin"
              type="date"
              value={checkin}
              min={new Date().toISOString().split("T")[0]}
              onChange={(e) => setCheckin(e.target.value)}
              className="w-full px-4 py-3.5 bg-background rounded-xl border border-gray-200 text-dark text-sm font-medium focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="checkout" className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-text/70">
              <Calendar size={14} className="text-secondary" />
              Check Out
            </label>
            <input
              id="checkout"
              type="date"
              value={checkout}
              min={checkin}
              onChange={(e) => setCheckout(e.target.value)}
              className="w-full px-4 py-3.5 bg-background rounded-xl border border-gray-200 text-dark text-sm font-medium focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="guests" className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-text/70">
              <Users size={14} className="text-secondary" />
              Guests
            </label>
            <select
              id="guests"
              value={guests}
              onChange={(e) => setGuests(e.target.value)}
              className="w-full px-4 py-3.5 bg-background rounded-xl border border-gray-200 text-dark text-sm font-medium focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary appearance-none cursor-pointer"
            >
              <option value="1">1 Guest</option>
              <option value="2">2 Guests</option>
              <option value="3">3 Guests</option>
              <option value="4">4 Guests</option>
              <option value="5">5+ Guests</option>
            </select>
          </div>

          <Button
            href={bookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            variant="primary"
            size="lg"
            className="w-full group"
          >
            Check Availability
            <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
          </Button>
        </div>
      </div>
    </motion.div>
  );
}
