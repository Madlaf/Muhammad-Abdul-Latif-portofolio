import React, { useState, useEffect } from "react";
import { Menu, X, Cpu, FileText } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface NavbarProps {
  onOpenCvModal: () => void;
}

export default function Navbar({ onOpenCvModal }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      // Simple active link detection
      const sections = ["core", "approach", "deployments", "gallery", "connect"];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "Core", id: "core" },
    { label: "Approach", id: "approach" },
    { label: "Deployments", id: "deployments" },
    { label: "Gallery", id: "gallery" },
    { label: "Connect", id: "connect" }
  ];

  const handleScrollTo = (id: string) => {
    setIsOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // Navbar offset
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
    <nav
      id="main-navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b ${
        scrolled
          ? "bg-white/90 backdrop-blur-md py-3 shadow-sm border-orange-200/50"
          : "bg-white/40 backdrop-blur-xs py-4 border-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8 flex items-center justify-between">
        {/* Brand Logo */}
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="flex items-center gap-2 group text-left cursor-pointer"
        >
          <div className="w-8 h-8 rounded bg-brand-primary flex items-center justify-center p-1.5 text-white transition-transform group-hover:rotate-6">
            <Cpu className="w-full h-full" />
          </div>
          <div>
            <span className="font-sans font-extrabold text-lg text-on-surface-dark tracking-tight">
              Muhammad Abdul Latif
            </span>
            <div className="text-[9px] font-mono tracking-wider text-brand-primary flex items-center gap-1 leading-none mt-0.5">
              <span className="w-1.5 h-1.5 rounded-full bg-status-success inline-block animate-pulse"></span>
              SYS_ACTIVE.elf
            </div>
          </div>
        </button>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          <ul className="flex items-center gap-6">
            {navLinks.map((link) => (
              <li key={link.id}>
                <button
                  onClick={() => handleScrollTo(link.id)}
                  className={`font-sans font-medium text-sm transition-colors relative py-1 cursor-pointer hover:text-brand-primary ${
                    activeSection === link.id
                      ? "text-brand-primary"
                      : "text-on-surface-variant"
                  }`}
                >
                  {link.label}
                  {activeSection === link.id && (
                    <motion.span
                      layoutId="activeNavIndicator"
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-brand-primary"
                      transition={{ type: "spring", stiffness: 350, damping: 30 }}
                    />
                  )}
                </button>
              </li>
            ))}
          </ul>

          {/* Prompt resume button */}
          <button
            onClick={() => {
              onOpenCvModal();
            }}
            id="nav-resume-btn"
            className="flex items-center gap-1.5 px-4 py-1.5 bg-brand-primary text-white font-mono text-xs font-bold rounded-lg hover:bg-opacity-90 transition-all shadow-sm tracking-wider active:scale-95 cursor-pointer"
          >
            <FileText className="w-3.5 h-3.5" />
            RESUME.bin
          </button>
        </div>

        {/* Mobile Hamburger toggle */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          id="mobile-nav-toggle"
          className="md:hidden p-1.5 rounded-md hover:bg-orange-50 text-on-surface-dark transition-colors"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t border-orange-100 overflow-hidden"
          >
            <div className="px-4 py-6 space-y-4">
              <ul className="space-y-3">
                {navLinks.map((link) => (
                  <li key={link.id}>
                    <button
                      onClick={() => handleScrollTo(link.id)}
                      className={`block w-full text-left py-2 px-3 rounded-lg font-sans text-sm font-medium transition-colors ${
                        activeSection === link.id
                          ? "bg-orange-50 text-brand-primary font-bold"
                          : "text-on-surface-variant hover:bg-gray-50"
                      }`}
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
              
              <hr className="border-orange-100" />

              <button
                onClick={() => {
                  setIsOpen(false);
                  onOpenCvModal();
                }}
                className="flex items-center justify-center gap-2 w-full py-3 bg-brand-primary text-white font-mono text-xs font-bold rounded-lg hover:bg-opacity-90 transition-all tracking-wider cursor-pointer"
              >
                <FileText className="w-4 h-4" />
                RESUME.bin
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
