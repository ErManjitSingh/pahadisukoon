import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const STORAGE_KEY = "ps_cookie_consent";

export default function CookieNotice() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      if (!localStorage.getItem(STORAGE_KEY)) setVisible(true);
    } catch {
      setVisible(true);
    }
  }, []);

  const accept = () => {
    try {
      localStorage.setItem(STORAGE_KEY, "1");
    } catch {
      /* ignore */
    }
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div className="fixed bottom-0 inset-x-0 z-[60] p-4 md:p-6 pointer-events-none">
      <div className="pointer-events-auto max-w-3xl mx-auto bg-dark text-white rounded-2xl px-5 py-4 md:px-6 md:py-5 flex flex-col md:flex-row md:items-center gap-4 border border-white/10">
        <p className="text-sm text-white/80 flex-1 leading-relaxed">
          We use cookies to understand how you reach us (calls, WhatsApp, bookings) and to keep the
          site working well. See our{" "}
          <Link to="/privacy-policy" className="text-secondary underline underline-offset-2">
            Privacy Policy
          </Link>
          .
        </p>
        <button
          type="button"
          onClick={accept}
          className="shrink-0 rounded-full bg-secondary text-dark font-semibold text-sm px-5 py-2.5 hover:opacity-90 transition-opacity"
        >
          Got it
        </button>
      </div>
    </div>
  );
}
