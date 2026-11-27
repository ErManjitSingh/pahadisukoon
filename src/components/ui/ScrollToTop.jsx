import { useEffect } from "react";
import { useLocation } from "react-router-dom";

export default function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0);
      return;
    }

    let cancelled = false;
    let attempts = 0;

    const scrollToHash = () => {
      if (cancelled) return;

      const el = document.querySelector(hash);
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
        return;
      }

      attempts += 1;
      if (attempts < 20) {
        requestAnimationFrame(scrollToHash);
      } else {
        window.scrollTo(0, 0);
      }
    };

    scrollToHash();

    return () => {
      cancelled = true;
    };
  }, [pathname, hash]);

  return null;
}
