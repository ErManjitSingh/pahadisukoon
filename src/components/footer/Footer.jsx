import { Mail, Phone, MapPin } from "lucide-react";
import { Link } from "react-router-dom";
import { FaInstagram, FaFacebook, FaWhatsapp } from "react-icons/fa";
import { SITE, NAV_LINKS } from "../../utils/constants";
import { images } from "../../utils/images";
import { handleCallClick, handleWhatsAppClick } from "../../utils/ads";

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const telUrl = `tel:${SITE.phone.replace(/\s+/g, "")}`;
  const whatsappUrl = `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(
    "Hi! I'd like to enquire about a stay at Pahadi Sukoon.",
  )}`;

  return (
    <footer id="contact" className="bg-dark text-white/80">
      <div className="max-w-7xl mx-auto px-5 md:px-8 pt-20 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-16">
          <div>
            <img src={images.logo} alt={SITE.name} className="w-16 h-16 rounded-full object-cover mb-4 ring-2 ring-secondary/30" />
            <h2 className="font-heading text-2xl text-white font-semibold mb-1">{SITE.name}</h2>
            <p className="text-secondary text-[10px] tracking-[0.3em] uppercase font-medium mb-5">
              {SITE.subtitle}
            </p>
            <p className="text-sm leading-relaxed text-white/60 mb-6">
              {SITE.tagline} Experience luxury mountain living at its finest in the heart of the Himalayas.
            </p>
            <div className="flex gap-3">
              <a
                href={SITE.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-secondary hover:text-dark transition-all duration-300"
                aria-label="Instagram"
              >
                <FaInstagram size={18} />
              </a>
              <a
                href={SITE.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-secondary hover:text-dark transition-all duration-300"
                aria-label="Facebook"
              >
                <FaFacebook size={18} />
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => handleWhatsAppClick(e, whatsappUrl)}
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-secondary hover:text-dark transition-all duration-300"
                aria-label="WhatsApp"
              >
                <FaWhatsapp size={18} />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-5">Navigation</h3>
            <ul className="space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-white/60 hover:text-secondary transition-colors duration-300"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-5">Contact</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-sm">
                <MapPin size={16} className="text-secondary mt-0.5 flex-shrink-0" />
                <span className="text-white/60">{SITE.address}</span>
              </li>
              <li className="flex items-center gap-3 text-sm">
                <Phone size={16} className="text-secondary flex-shrink-0" />
                <a
                  href={telUrl}
                  onClick={(e) => handleCallClick(e, telUrl)}
                  className="text-white/60 hover:text-secondary transition-colors"
                >
                  {SITE.phone}
                </a>
              </li>
              <li className="flex items-center gap-3 text-sm">
                <Mail size={16} className="text-secondary flex-shrink-0" />
                <a href={`mailto:${SITE.email}`} className="text-white/60 hover:text-secondary transition-colors">
                  {SITE.email}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-5">Quick Booking</h3>
            <p className="text-sm text-white/60 mb-4">
              Have questions or want to book directly? Reach us on WhatsApp for instant assistance.
            </p>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => handleWhatsAppClick(e, whatsappUrl)}
              className="inline-flex items-center gap-2 px-5 py-3 bg-[#25D366] text-white rounded-xl text-sm font-semibold hover:bg-[#20bd5a] transition-colors"
            >
              <FaWhatsapp size={18} />
              Chat on WhatsApp
            </a>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/40">
            © {currentYear} {SITE.name}. All rights reserved.
          </p>
          <div className="flex gap-6 text-xs text-white/40">
            <Link to="/privacy-policy" className="hover:text-secondary transition-colors">Privacy Policy</Link>
            <Link to="/terms-and-conditions" className="hover:text-secondary transition-colors">Terms & Conditions</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
