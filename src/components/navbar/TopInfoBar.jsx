import { Phone, MapPin } from "lucide-react";
import { SITE } from "../../utils/constants";
import { handleCallClick } from "../../utils/ads";

export default function TopInfoBar() {
  const tel = SITE.phone.replace(/\s+/g, "");
  const telUrl = `tel:${tel}`;

  return (
    <div className="bg-dark text-white/90 border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-2 flex flex-col sm:flex-row items-center justify-center sm:justify-between gap-1.5 sm:gap-4 text-[11px] md:text-xs tracking-wide">
        <a
          href={telUrl}
          onClick={(e) => handleCallClick(e, telUrl)}
          className="inline-flex items-center gap-2 hover:text-secondary transition-colors"
        >
          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-secondary/20 text-secondary">
            <Phone size={11} strokeWidth={2.5} />
          </span>
          <span className="font-medium">{SITE.phone}</span>
        </a>

        <div className="hidden md:block h-3 w-px bg-white/20" aria-hidden />

        <p className="inline-flex items-center gap-2 text-white/70 text-center sm:text-left max-w-full">
          <span className="hidden sm:flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-secondary/20 text-secondary">
            <MapPin size={11} strokeWidth={2.5} />
          </span>
          <span className="sm:hidden truncate max-w-[90vw]">{SITE.shortAddress}</span>
          <span className="hidden sm:inline">{SITE.shortAddress}</span>
        </p>
      </div>
    </div>
  );
}
