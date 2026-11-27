import Navbar from "../components/navbar/Navbar";
import Footer from "../components/footer/Footer";
import BackToTop from "../components/ui/BackToTop";
import WhatsAppFloat from "../components/ui/WhatsAppFloat";
import CallFloat from "../components/ui/CallFloat";
import CookieNotice from "../components/ui/CookieNotice";

export default function MainLayout({ children }) {
  return (
    <>
      <Navbar />
      <main className="w-full overflow-x-hidden">{children}</main>
      <Footer />
      <BackToTop />
      <CallFloat />
      <WhatsAppFloat />
      <CookieNotice />
    </>
  );
}
