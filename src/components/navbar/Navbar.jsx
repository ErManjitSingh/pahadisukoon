import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useScrollPosition } from "../../hooks/useScrollPosition";
import { NAV_LINKS, SITE } from "../../utils/constants";
import { handleBookClick } from "../../utils/ads";
import { images } from "../../utils/images";
import Button from "../ui/Button";
import TopInfoBar from "./TopInfoBar";

export default function Navbar() {
  const scrolled = useScrollPosition(60);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const isHome = location.pathname === "/";
  const solidNav = !isHome || scrolled;

  const handleNavClick = (href) => {
    setMobileOpen(false);
    if (isHome) {
      const el = document.querySelector(href);
      if (el) el.scrollIntoView({ behavior: "smooth" });
      return;
    }
    navigate({ pathname: "/", hash: href.replace(/^#/, "") });
  };

  return (
    <>
      <motion.div
        className="fixed top-0 left-0 right-0 z-50"
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
      >
        <TopInfoBar />
        <header
          className={`transition-all duration-500 ${
            solidNav
              ? "bg-white/95 backdrop-blur-xl shadow-[0_4px_30px_rgba(23,36,29,0.08)] py-3"
              : "bg-transparent py-4 md:py-5"
          }`}
        >
          <div className="max-w-7xl mx-auto px-5 md:px-8 flex items-center justify-between">
            <Link to="/" className="group flex items-center gap-3">
              <img
                src={images.logo}
                alt={SITE.name}
                className="w-10 h-10 md:w-12 md:h-12 rounded-full object-cover ring-2 ring-secondary/40"
              />
              <div>
                <p
                  className={`font-heading text-lg md:text-xl font-semibold tracking-wide transition-colors duration-300 leading-tight ${
                    solidNav ? "text-dark" : "!text-white"
                  }`}
                >
                  {SITE.name}
                </p>
                <p
                  className={`text-[8px] md:text-[9px] tracking-[0.25em] uppercase font-medium transition-colors duration-300 ${
                    solidNav ? "text-secondary" : "text-white/70"
                  }`}
                >
                  {SITE.subtitle}
                </p>
              </div>
            </Link>

            <nav className="hidden lg:flex items-center gap-8">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => { e.preventDefault(); handleNavClick(link.href); }}
                  className={`text-sm font-medium tracking-wide transition-all duration-300 hover:text-secondary relative group ${
                    solidNav ? "text-text" : "text-white"
                  }`}
                >
                  {link.label}
                  <span className="absolute -bottom-1 left-0 w-0 h-[1.5px] bg-secondary transition-all duration-300 group-hover:w-full" />
                </a>
              ))}
            </nav>

            <div className="hidden lg:block">
              <a
                href={SITE.bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => handleBookClick(e, SITE.bookingUrl)}
                className={solidNav ? "btn-primary" : "btn-secondary"}
              >
                Book Now
              </a>
            </div>

            <button
              className={`lg:hidden p-2 transition-colors ${solidNav ? "text-dark" : "text-white"}`}
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </header>
      </motion.div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="fixed inset-0 z-40 lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="absolute inset-0 bg-dark/60 backdrop-blur-sm" onClick={() => setMobileOpen(false)} />
            <motion.nav
              className="absolute top-0 right-0 w-[280px] h-full bg-white shadow-luxury-lg p-8 pt-28"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
            >
              <div className="flex flex-col gap-6">
                {NAV_LINKS.map((link, i) => (
                  <motion.a
                    key={link.href}
                    href={link.href}
                    onClick={(e) => { e.preventDefault(); handleNavClick(link.href); }}
                    className="text-lg font-medium text-dark hover:text-primary transition-colors"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                  >
                    {link.label}
                  </motion.a>
                ))}
                <Button
                  href={SITE.bookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="primary"
                  size="md"
                  className="mt-4 w-full"
                  onClick={(e) => handleBookClick(e, SITE.bookingUrl)}
                >
                  Book Now
                </Button>
              </div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
