import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

export default function AnimatedCounter({ value, suffix = "", decimal = false, label }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;

    const duration = 2000;
    const steps = 60;
    const increment = value / steps;
    let current = 0;
    let step = 0;

    const timer = setInterval(() => {
      step++;
      current = Math.min(value, current + increment);
      setCount(decimal ? parseFloat(current.toFixed(1)) : Math.floor(current));
      if (step >= steps) {
        setCount(value);
        clearInterval(timer);
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, [isInView, value, decimal]);

  return (
    <div ref={ref} className="text-center">
      <div className="font-heading text-4xl md:text-5xl font-semibold text-dark mb-2">
        {decimal ? count.toFixed(1) : count}
        {suffix && <span className="text-secondary">{suffix}</span>}
      </div>
      <p className="text-sm text-text font-medium tracking-wide">{label}</p>
    </div>
  );
}

export function StatsRow({ stats }) {
  return (
    <motion.div
      className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
    >
      {stats.map((stat) => (
        <AnimatedCounter key={stat.label} {...stat} />
      ))}
    </motion.div>
  );
}
