import React, { ReactNode } from "react";

interface SectionLayoutProps {
  id?: string;
  className?: string;
  dotGrid?: boolean;
  dotGridFine?: boolean;
  borderBottom?: boolean;
  children: ReactNode;
}

export default function SectionLayout({
  id,
  className = "",
  dotGrid = false,
  dotGridFine = false,
  borderBottom = true,
  children,
}: SectionLayoutProps) {
  const bgClasses = [
    dotGrid ? "dot-grid" : "",
    dotGridFine ? "dot-grid-fine" : "",
    borderBottom ? "border-b border-orange-200/40" : "",
  ].filter(Boolean).join(" ");

  return (
    <section
      id={id}
      className={`py-16 md:py-20 relative overflow-hidden transition-all duration-300 ${bgClasses} ${className}`}
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8 w-full relative z-10">
        {children}
      </div>
    </section>
  );
}
