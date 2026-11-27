import { motion } from "framer-motion";
import { Calendar, Users, ArrowRight, Loader2, RefreshCw } from "lucide-react";
import { useBooking } from "../../context/BookingContext";
import { buildBookingUrl, formatInr } from "../../utils/bookingApi";
import { handleBookClick } from "../../utils/ads";
import Button from "../ui/Button";

export default function FloatingBooking() {
  const {
    checkIn,
    setCheckIn,
    checkOut,
    setCheckOut,
    guests,
    setGuests,
    rooms,
    loading,
    error,
    updatedAt,
  } = useBooking();

  const bookingUrl = buildBookingUrl({ checkIn, checkOut });
  const availableRooms = rooms.filter((r) => !r.soldOut);
  const lowestPrice = availableRooms.reduce(
    (min, r) => (min === null || r.priceFrom < min ? r.priceFrom : min),
    null,
  );

  const scrollToCottages = () => {
    document.getElementById("cottages")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.5, ease: "easeOut" }}
    >
      <div className="bg-white rounded-[25px] shadow-luxury-lg p-6 md:p-8 border border-gray-100">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-5 md:gap-6 items-end">
          <div className="space-y-2">
            <label
              htmlFor="checkin"
              className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-text/70"
            >
              <Calendar size={14} className="text-secondary" />
              Check In
            </label>
            <input
              id="checkin"
              type="date"
              value={checkIn}
              min={new Date().toISOString().split("T")[0]}
              onChange={(e) => {
                setCheckIn(e.target.value);
                if (e.target.value >= checkOut) {
                  const next = new Date(e.target.value);
                  next.setDate(next.getDate() + 1);
                  setCheckOut(next.toISOString().split("T")[0]);
                }
              }}
              className="w-full px-4 py-3.5 bg-background rounded-xl border border-gray-200 text-dark text-sm font-medium focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
            />
          </div>

          <div className="space-y-2">
            <label
              htmlFor="checkout"
              className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-text/70"
            >
              <Calendar size={14} className="text-secondary" />
              Check Out
            </label>
            <input
              id="checkout"
              type="date"
              value={checkOut}
              min={checkIn}
              onChange={(e) => setCheckOut(e.target.value)}
              className="w-full px-4 py-3.5 bg-background rounded-xl border border-gray-200 text-dark text-sm font-medium focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
            />
          </div>

          <div className="space-y-2">
            <label
              htmlFor="guests"
              className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-text/70"
            >
              <Users size={14} className="text-secondary" />
              Guests
            </label>
            <select
              id="guests"
              value={String(guests)}
              onChange={(e) => setGuests(Number(e.target.value))}
              className="w-full px-4 py-3.5 bg-background rounded-xl border border-gray-200 text-dark text-sm font-medium focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary appearance-none cursor-pointer"
            >
              <option value="1">1 Guest</option>
              <option value="2">2 Guests</option>
              <option value="3">3 Guests</option>
              <option value="4">4 Guests</option>
            </select>
          </div>

          <Button
            onClick={scrollToCottages}
            variant="primary"
            size="lg"
            className="w-full group"
          >
            {loading ? (
              <>
                <Loader2 size={18} className="animate-spin" />
                Checking...
              </>
            ) : (
              <>
                Check Availability
                <ArrowRight
                  size={18}
                  className="transition-transform group-hover:translate-x-1"
                />
              </>
            )}
          </Button>
        </div>

        <div className="mt-5 pt-5 border-t border-gray-100 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div className="text-sm text-text">
            {error ? (
              <span className="text-red-600">{error}</span>
            ) : loading && !rooms.length ? (
              <span className="inline-flex items-center gap-2">
                <Loader2 size={14} className="animate-spin text-secondary" />
                Fetching live rates…
              </span>
            ) : availableRooms.length ? (
              <span>
                <span className="font-semibold text-dark">
                  {availableRooms.length} cottage
                  {availableRooms.length > 1 ? "s" : ""} available
                </span>
                {lowestPrice ? (
                  <>
                    {" "}
                    · from{" "}
                    <span className="font-semibold text-primary">
                      {formatInr(lowestPrice)}
                    </span>
                    /night
                  </>
                ) : null}
              </span>
            ) : (
              <span>No cottages available for these dates</span>
            )}
            {updatedAt && !error ? (
              <span className="ml-2 text-xs text-text/50 inline-flex items-center gap-1">
                <RefreshCw size={10} />
                live · updates every minute
              </span>
            ) : null}
          </div>

          <a
            href={bookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => handleBookClick(e, bookingUrl)}
            className="text-sm font-semibold text-primary hover:underline inline-flex items-center gap-1"
          >
            Book on official engine
            <ArrowRight size={14} />
          </a>
        </div>
      </div>
    </motion.div>
  );
}
