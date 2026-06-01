import React, { ReactNode } from "react";
import { LucideIcon } from "lucide-react";

interface SectionHeaderProps {
  index: string;
  title: string;
  icon: LucideIcon;
  rightElement?: ReactNode;
  subtitle?: string;
  description?: string;
}

export default function SectionHeader({
  index,
  title,
  icon: Icon,
  rightElement,
  subtitle,
  description,
}: SectionHeaderProps) {
  return (
    <div className="mb-10 pb-4 border-b border-orange-200/20">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-brand-primary/[0.06] border border-brand-primary/10 flex items-center justify-center text-brand-primary">
              <Icon className="w-4 h-4" />
            </div>
            <div className="flex items-center gap-2 bg-brand-primary/[0.04] border border-brand-primary/10 px-3 py-1 rounded-md">
              <span className="font-mono text-xs font-extrabold text-brand-primary bg-brand-primary/10 px-1.5 py-0.5 rounded">
                {index}
              </span>
              <span className="font-mono text-xs font-semibold text-brand-primary/30">//</span>
              <h2 className="font-mono text-xs font-black tracking-widest text-[#544433] uppercase">
                {title}
              </h2>
              <span className="w-1.5 h-1.5 rounded-full bg-interface-orange ml-1 mt-0.5 scale-90 opacity-90 block led-pulse flex-shrink-0"></span>
            </div>
          </div>
          {subtitle && (
            <h3 className="font-sans font-extrabold text-2xl sm:text-3xl text-on-surface-dark tracking-tight pt-1">
              {subtitle}
            </h3>
          )}
          {description && (
            <p className="font-sans text-xs sm:text-sm text-on-surface-variant max-w-2xl leading-relaxed">
              {description}
            </p>
          )}
        </div>
        {rightElement && (
          <div className="flex items-center gap-1.5 self-start md:self-end">
            {rightElement}
          </div>
        )}
      </div>
    </div>
  );
}
