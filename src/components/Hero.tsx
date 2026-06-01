import React from "react";
import { ArrowRight, Terminal, Cpu, FileText } from "lucide-react";
import { motion } from "motion/react";
import profilePic from "../assets/images/profile_picture_1779377628564.png.jpg";

interface HeroProps {
  onOpenCvModal: () => void;
}

export default function Hero({ onOpenCvModal }: HeroProps) {
  const handleScrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <section id="hero" className="relative min-h-[90vh] flex items-center py-20 md:py-24 border-b border-orange-200/40 dot-grid overflow-hidden mt-16">
      {/* Decorative Blueprint Guide Lines */}
      <div className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-orange-300/30 to-transparent"></div>
      <div className="absolute top-10 left-10 text-[10px] font-mono text-orange-400/40 select-none hidden md:block">
        GRID_UNIT: 20px<br/>LATENCY: <span className="text-status-success font-semibold">14ms</span>
      </div>
      <div className="absolute right-10 bottom-10 text-[10px] font-mono text-orange-400/40 select-none text-right hidden md:block">
        FRMWR_VER: v2.4.9.elf<br/>MCU: ESP32-WROOM-32E
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-8 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Hero Left Content */}
          <div className="lg:col-span-7 flex flex-col items-start space-y-6">
            
            {/* System Status Pill */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="px-3.5 py-1.5 rounded-full border border-orange-200 bg-orange-50/70 text-brand-primary font-mono text-[11px] font-bold tracking-wider uppercase flex items-center gap-2"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-status-success opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-status-success"></span>
              </span>
              SYSTEM STATUS: OPTIMAL
            </motion.div>

            {/* Main Headline */}
            <h1 className="font-sans font-extrabold text-4xl sm:text-5xl lg:text-5.5xl text-on-surface-dark tracking-tight leading-tight select-none">
              Embedded Systems & <span className="text-interface-orange relative">
                IoT
                <span className="absolute -bottom-1.5 left-0 right-0 h-1 bg-interface-orange/25 rounded-full"></span>
              </span> Engineer
            </h1>

            {/* Subtitle Accent */}
            <p className="font-sans font-medium text-lg sm:text-xl text-brand-primary leading-relaxed max-w-2xl">
              Designing reliable firmware, industrial IoT systems, and embedded monitoring solutions for real-world deployment.
            </p>

            {/* Detailed Engineering paragraph */}
            <p className="font-sans text-sm sm:text-base text-on-surface-variant leading-relaxed max-w-xl">
              I build embedded and IoT systems focused on industrial communication, telemetry, power optimization, and reliable hardware-software integration using ESP32, RS485, Modbus, and 4G technologies.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap gap-4 pt-2">
              <button
                onClick={() => handleScrollToSection("deployments")}
                id="hero-explore-btn"
                className="px-6 py-3.5 bg-interface-orange text-white font-mono text-xs font-bold tracking-wider rounded-xl uppercase flex items-center gap-2 hover:bg-opacity-95 transition-all shadow-md group border-2 border-transparent cursor-pointer active:scale-95"
              >
                <Cpu className="w-4 h-4 group-hover:rotate-12 transition-transform" />
                Explore Architecture
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={() => handleScrollToSection("core")}
                id="hero-techstack-btn"
                className="px-6 py-3.5 bg-white text-on-surface-dark font-mono text-xs font-bold tracking-wider rounded-xl border border-orange-200 hover:bg-orange-50/40 hover:border-interface-orange transition-all uppercase flex items-center gap-2 cursor-pointer active:scale-95"
              >
                <Terminal className="w-4 h-4 text-brand-primary" />
                Technical Stack
              </button>

              <button
                onClick={onOpenCvModal}
                id="hero-cv-btn"
                className="px-6 py-3.5 bg-brand-primary text-white font-mono text-xs font-bold tracking-wider rounded-xl hover:bg-opacity-90 transition-all shadow-md uppercase flex items-center gap-2 cursor-pointer active:scale-95"
              >
                <FileText className="w-4 h-4 text-orange-200" />
                Download CV // Resume
              </button>
            </div>
          </div>

          {/* Hero Right Media Panel */}
          <div className="lg:col-span-5 flex justify-center">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative p-3"
            >
              {/* Technical Orange Outer Box Offset */}
              <div className="absolute inset-0 border border-brand-primary/20 rounded-2xl transform translate-x-4 translate-y-4 pointer-events-none"></div>
              
              {/* LED diagnostic corner markers */}
              <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-interface-orange pointer-events-none"></div>
              <div className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-interface-orange pointer-events-none"></div>
              <div className="absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 border-interface-orange pointer-events-none"></div>
              <div className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-interface-orange pointer-events-none"></div>

              {/* Main Card Wrapper */}
              <div className="relative bg-white p-2 border border-orange-200/60 rounded-xl shadow-lg shadow-orange-100/50">
                <div className="relative overflow-hidden rounded-lg aspect-square max-w-[340px] md:max-w-[380px]">
                  {/* Real Portrait image */}
                  <img
                    src={profilePic}
                    alt="Muhammad Abdul Latif Profile"
                    className="w-full h-full object-cover filter grayscale hover:grayscale-0 transition-all duration-700"
                    referrerPolicy="no-referrer"
                  />
                  
                  {/* Subtle telemetry scanning effect / lines */}
                  <div className="absolute inset-0 bg-linear-to-b from-brand-primary/5 via-transparent to-brand-primary/10 pointer-events-none"></div>
                  
                  {/* Hardware details tag */}
                  <div className="absolute bottom-2 left-2 px-2.5 py-1 bg-on-surface-dark/95 backdrop-blur-md text-white font-mono text-[9px] tracking-widest rounded-md uppercase">
                    SYS.LOG: ONLINE_ACTIVE
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
