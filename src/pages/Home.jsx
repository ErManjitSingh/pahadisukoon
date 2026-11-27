import Hero from "../components/hero/Hero";
import FloatingBooking from "../components/hero/FloatingBooking";
import FeatureCards from "../components/hero/FeatureCards";
import About from "../components/about/About";
import Cottages from "../components/cottages/Cottages";
import Amenities from "../components/amenities/Amenities";
import Gallery from "../components/gallery/Gallery";
import Experiences from "../components/experiences/Experiences";
import Testimonials from "../components/testimonials/Testimonials";
import FAQ from "../components/faq/FAQ";
import NearbyAttractions from "../components/attractions/NearbyAttractions";
import CTA from "../components/cta/CTA";
import { BookingProvider } from "../context/BookingContext";

export default function Home() {
  return (
    <BookingProvider>
      <Hero />
      <div className="relative z-20 -mt-12 md:-mt-16 px-5 md:px-8 max-w-5xl mx-auto">
        <FloatingBooking />
      </div>
      <FeatureCards />
      <About />
      <Cottages />
      <Amenities />
      <Gallery />
      <Experiences />
      <Testimonials />
      <FAQ />
      <NearbyAttractions />
      <CTA />
    </BookingProvider>
  );
}
