import { COTTAGES } from "../../utils/constants";
import { useBooking } from "../../context/BookingContext";
import SectionHeading from "../ui/SectionHeading";
import CottageCard from "./CottageCard";

export default function Cottages() {
  const { loading, error, updatedAt, rooms } = useBooking();
  const liveCount = rooms.filter((r) => !r.soldOut).length;

  return (
    <section id="cottages" className="py-24 md:py-32 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <SectionHeading
          label="Our Cottages"
          title="Eco A-Frame & Premium Stays"
          subtitle="Live availability and prices from our booking engine — rates update in real time for your selected dates."
        />

        <div className="mb-8 flex flex-wrap items-center gap-3 text-sm text-text">
          {loading ? (
            <span className="rounded-full bg-background px-3 py-1.5 border border-gray-100">
              Syncing live inventory…
            </span>
          ) : error ? (
            <span className="rounded-full bg-red-50 text-red-700 px-3 py-1.5">
              {error}
            </span>
          ) : (
            <span className="rounded-full bg-background px-3 py-1.5 border border-gray-100">
              {liveCount} room type{liveCount === 1 ? "" : "s"} available now
              {updatedAt
                ? ` · updated ${updatedAt.toLocaleTimeString("en-IN", {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}`
                : ""}
            </span>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-7 md:gap-8">
          {COTTAGES.map((cottage, i) => (
            <CottageCard key={cottage.id} cottage={cottage} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
