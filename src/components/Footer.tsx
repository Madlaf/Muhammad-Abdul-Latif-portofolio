import React from "react";
import { Hammer, Database, Layers } from "lucide-react";

export default function Footer() {
  const handleFootlinkClick = (id: string) => {
    // 1. Dispatch custom event to change current slide
    window.dispatchEvent(new CustomEvent("changeSlide", { detail: id }));

    // 2. Scroll smoothly to gallery container
    const gallerySection = document.getElementById("gallery");
    if (gallerySection) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = gallerySection.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <footer className="bg-[#f7f9fb] border-t border-orange-200/50 py-8 relative">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          
          {/* Footer Left */}
          <div className="space-y-1.5">
            <span className="font-sans font-extrabold text-sm text-on-surface-dark block select-none">
              Muhammad Abdul Latif
            </span>
            <span className="font-mono text-[10.5px] text-[#544433]/70 font-semibold block">
              © 2024 - 2026 | Embedded Systems & IoT Engineer
            </span>
          </div>

          {/* Footer Right - Schematic Documents links */}
          <div className="flex flex-wrap items-center justify-center gap-6">
            <button
              onClick={() => handleFootlinkClick("pcb")}
              className="text-[11px] font-mono text-on-surface-variant font-bold hover:text-brand-primary transition-colors cursor-pointer uppercase flex items-center gap-1.5"
            >
              <Layers className="w-3.5 h-3.5 text-orange-400" />
              Schematics
            </button>
            <button
              onClick={() => handleFootlinkClick("firmware")}
              className="text-[11px] font-mono text-on-surface-variant font-bold hover:text-brand-primary transition-colors cursor-pointer uppercase flex items-center gap-1.5"
            >
              <Database className="w-3.5 h-3.5 text-orange-400" />
              Firmware Docs
            </button>
            <button
              onClick={() => handleFootlinkClick("assembly")}
              className="text-[11px] font-mono text-on-surface-variant font-bold hover:text-[#885200] transition-colors cursor-pointer uppercase flex items-center gap-1.5"
            >
              <Hammer className="w-3.5 h-3.5 text-orange-400" />
              Tech Archive
            </button>
          </div>

        </div>
      </div>
    </footer>
  );
}
