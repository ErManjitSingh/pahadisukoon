export default function Button({
  children,
  variant = "primary",
  size = "md",
  className = "",
  onClick,
  href,
  target,
  rel,
  type = "button",
}) {
  const base = "inline-flex items-center justify-center gap-2 font-semibold rounded-full transition-colors duration-300";

  const variants = {
    primary: "btn-primary",
    secondary: "btn-secondary",
    outline: `${base} border-2 border-white !text-white hover:bg-white hover:!text-dark px-9 py-4 text-base`,
    outlineDark: `${base} border-2 border-primary text-primary hover:bg-primary hover:text-white px-7 py-3.5 text-sm`,
    ghost: `${base} text-primary hover:bg-primary/10 px-7 py-3.5 text-sm`,
  };

  const sizes = {
    sm: " !px-5 !py-2.5 !text-sm",
    md: "",
    lg: " !px-9 !py-4 !text-base",
  };

  const sizeExtra = (variant === "primary" || variant === "secondary") ? sizes[size] : "";
  const classes = `${variants[variant]}${sizeExtra} ${className}`.trim();

  if (href) {
    return (
      <a href={href} className={classes} target={target} rel={rel} onClick={onClick}>
        {children}
      </a>
    );
  }

  return (
    <button type={type} className={classes} onClick={onClick}>
      {children}
    </button>
  );
}
