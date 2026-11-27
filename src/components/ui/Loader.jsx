import { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { images } from "../../utils/images";

export default function Loader({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        const next = prev + Math.random() * 12 + 8;
        if (next >= 100) {
          clearInterval(interval);
          setProgress(100);
          setTimeout(() => setDone(true), 300);
          return 100;
        }
        return next;
      });
    }, 100);

    const safety = setTimeout(() => {
      clearInterval(interval);
      setProgress(100);
      setDone(true);
    }, 3000);

    return () => {
      clearInterval(interval);
      clearTimeout(safety);
    };
  }, []);

  useEffect(() => {
    if (!done) return;
    const timer = setTimeout(() => onCompleteRef.current?.(), 500);
    return () => clearTimeout(timer);
  }, [done]);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center"
          style={{ backgroundColor: "#17241D" }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="text-center">
            <img
              src={images.logo}
              alt="Pahadi Sukoon"
              className="w-20 h-20 rounded-full object-cover mx-auto mb-6 ring-2 ring-secondary/50"
            />
            <h1
              className="text-4xl md:text-5xl text-white font-medium tracking-wider mb-2"
              style={{ fontFamily: '"Cormorant Garamond", Georgia, serif' }}
            >
              PAHADI SUKOON
            </h1>
            <p
              className="text-xs tracking-[0.35em] uppercase font-medium mb-8"
              style={{ color: "#D4A85D" }}
            >
              A Frame Cottage
            </p>

            <div className="w-48 h-[2px] rounded-full overflow-hidden mx-auto" style={{ backgroundColor: "rgba(255,255,255,0.1)" }}>
              <div
                className="h-full rounded-full transition-all duration-200"
                style={{ width: `${Math.min(progress, 100)}%`, backgroundColor: "#D4A85D" }}
              />
            </div>

            <p className="text-white/40 text-xs mt-4 tracking-widest">
              {Math.min(Math.floor(progress), 100)}%
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
