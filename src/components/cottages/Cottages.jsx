import { COTTAGES } from "../../utils/constants";
import SectionHeading from "../ui/SectionHeading";
import CottageCard from "./CottageCard";

export default function Cottages() {
  return (
    <section id="cottages" className="py-24 md:py-32 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <SectionHeading
          label="Our Cottages"
          title="Eco A-Frame & Premium Stays"
          subtitle="8 eco A-frame cottages with mountain and river views, plus luxury and premium mountain-view cottages in Village Heeru, McLeod Ganj."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-7 md:gap-8">
          {COTTAGES.map((cottage, i) => (
            <CottageCard key={cottage.id} cottage={cottage} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
