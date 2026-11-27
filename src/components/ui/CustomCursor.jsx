import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function CustomCursor() {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [hovering, setHovering] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const isTouch = "ontouchstart" in window;
    if (isTouch) return;

    document.body.classList.add("custom-cursor-active");
    setVisible(true);

    const move = (e) => setPosition({ x: e.clientX, y: e.clientY });

    const handleOver = (e) => {
      const target = e.target.closest("a, button, [data-cursor]");
      setHovering(!!target);
    };

    window.addEventListener("mousemove", move);
    document.addEventListener("mouseover", handleOver);

    return () => {
      document.body.classList.remove("custom-cursor-active");
      window.removeEventListener("mousemove", move);
      document.removeEventListener("mouseover", handleOver);
    };
  }, []);

  if (!visible) return null;

  return (
    <>
      <motion.div
        className="fixed top-0 left-0 w-3 h-3 bg-secondary rounded-full pointer-events-none z-[10000] mix-blend-difference"
        animate={{ x: position.x - 6, y: position.y - 6 }}
        transition={{ type: "spring", stiffness: 500, damping: 28, mass: 0.5 }}
      />
      <motion.div
        className="fixed top-0 left-0 border border-secondary/50 rounded-full pointer-events-none z-[9999]"
        animate={{
          x: position.x - (hovering ? 24 : 16),
          y: position.y - (hovering ? 24 : 16),
          width: hovering ? 48 : 32,
          height: hovering ? 48 : 32,
        }}
        transition={{ type: "spring", stiffness: 300, damping: 25, mass: 0.8 }}
      />
    </>
  );
}
