import React, { ReactNode } from "react";
import { motion } from "motion/react";

interface CardProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  hoverGlow?: boolean;
  padded?: boolean;
  minHeight?: string;
  animate?: boolean;
  key?: any;
}

export default function Card({
  children,
  className = "",
  onClick,
  hoverGlow = true,
  padded = true,
  minHeight,
  animate = true,
}: CardProps) {
  const CardWrapper = onClick ? "button" : "div";

  const computedClasses = [
    "bg-white border rounded-xl shadow-xs text-left w-full block transition-all duration-300",
    onClick ? "cursor-pointer focus:outline-hidden focus:ring-2 focus:ring-interface-orange/45" : "",
    padded ? "p-6" : "",
    hoverGlow ? "border-orange-200/50 hover:border-interface-orange hover:shadow-md" : "border-orange-250/50",
    className,
  ].filter(Boolean).join(" ");

  const combinedStyles = minHeight ? { minHeight } : {};

  if (!animate) {
    if (onClick) {
      return (
        <button
          onClick={onClick}
          className={computedClasses}
          style={combinedStyles}
        >
          {children}
        </button>
      );
    }
    return (
      <div className={computedClasses} style={combinedStyles}>
        {children}
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.5 }}
      whileHover={onClick ? { scale: 1.01 } : undefined}
      whileTap={onClick ? { scale: 0.99 } : undefined}
      className={computedClasses}
      style={combinedStyles}
    >
      {onClick ? (
        <button
          onClick={onClick}
          className="w-full text-left focus:outline-hidden h-full block"
        >
          {children}
        </button>
      ) : (
        children
      )}
    </motion.div>
  );
}
