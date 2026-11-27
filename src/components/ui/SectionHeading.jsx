import { motion } from "framer-motion";
import { fadeInUp } from "../../animations/variants";

export default function SectionHeading({
  label,
  title,
  subtitle,
  align = "center",
  light = false,
}) {
  const alignClass = align === "center" ? "text-center mx-auto" : "text-left";

  return (
    <motion.div
      className={`max-w-2xl mb-14 ${alignClass}`}
      variants={fadeInUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
    >
      {label && (
        <span
          className={`inline-block text-xs font-semibold tracking-[0.25em] uppercase mb-4 ${
            light ? "text-secondary" : "text-secondary"
          }`}
        >
          {label}
        </span>
      )}
      <h2
        className={`font-heading text-4xl md:text-5xl lg:text-[3.25rem] font-medium leading-tight mb-5 ${
          light ? "text-white" : "text-dark"
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p className={`text-base md:text-lg leading-relaxed ${light ? "text-white/70" : "text-text"}`}>
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
