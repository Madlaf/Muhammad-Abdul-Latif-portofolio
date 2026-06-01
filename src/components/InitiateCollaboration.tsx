import React from "react";
import { Mail, Linkedin, Github, MessageSquare, Handshake, FileText } from "lucide-react";
import SectionLayout from "./ui/SectionLayout";

interface InitiateCollaborationProps {
  onOpenCvModal: () => void;
}

export default function InitiateCollaboration({ onOpenCvModal }: InitiateCollaborationProps) {
  const email = "mal533894@gmail.com";

  return (
    <SectionLayout
      id="connect"
      className="bg-[#885200] text-white"
      dotGridFine={true}
      borderBottom={false}
    >
      {/* Schematic grid subtle opacity overlay */}
      <div className="absolute inset-0 bg-black/10 pointer-events-none"></div>

      <div className="text-center space-y-8 relative z-10">
        
        {/* Section Icon */}
        <div className="mx-auto w-12 h-12 rounded-full border border-white/20 bg-white/5 flex items-center justify-center text-white/90">
          <Handshake className="w-6 h-6 animate-pulse" />
        </div>

        {/* Conceptual Headline details */}
        <div className="space-y-3 max-w-2xl mx-auto">
          <h2 className="font-sans font-extrabold text-3xl sm:text-4xl tracking-tight">
            Initiate Collaboration
          </h2>
          <p className="font-sans text-orange-100/90 text-sm sm:text-base leading-relaxed">
            Open for embedded systems, IoT, and firmware engineering opportunities. Whether you need a system architect or a hardware specialist, let's connect.
          </p>
        </div>

        {/* Horizontal Action buttons container */}
        <div className="flex flex-wrap items-center justify-center gap-4 pt-4 max-w-4xl mx-auto">
          
          {/* Email.send() filled active button */}
          <a
            href={`mailto:${email}`}
            id="cta-email-btn"
            className="flex items-center gap-2 px-6 py-3.5 bg-[#ffecd1] text-[#885200] font-mono text-xs font-extrabold tracking-wider rounded-xl hover:bg-[#fff9f0] transition-all shadow-md cursor-pointer uppercase active:scale-95 border border-orange-200"
          >
            <Mail className="w-4 h-4" />
            EMAIL.send()
          </a>

          {/* Download CV button with primary attention */}
          <button
            onClick={onOpenCvModal}
            id="cta-cv-btn"
            className="flex items-center gap-2 px-6 py-3.5 bg-white text-[#885200] font-mono text-xs font-extrabold tracking-wider rounded-xl hover:bg-orange-50 transition-all shadow-md cursor-pointer uppercase active:scale-95"
          >
            <FileText className="w-4 h-4 text-interface-orange" />
            DOWNLOAD_CV()
          </button>

          {/* LinkedIn outline link */}
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            id="cta-linkedin-btn"
            className="flex items-center gap-2 px-6 py-3.5 border border-white/40 hover:border-white hover:bg-white/5 text-white font-mono text-xs font-bold tracking-wider rounded-xl transition-all cursor-pointer uppercase active:scale-95"
          >
            <Linkedin className="w-4 h-4" />
            LINKEDIN
          </a>

          {/* GitHub outline link */}
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            id="cta-github-btn"
            className="flex items-center gap-2 px-6 py-3.5 border border-white/40 hover:border-white hover:bg-white/5 text-white font-mono text-xs font-bold tracking-wider rounded-xl transition-all cursor-pointer uppercase active:scale-95"
          >
            <Github className="w-4 h-4" />
            GITHUB
          </a>

          {/* WhatsApp outline link */}
          <a
            href="https://wa.me/"
            target="_blank"
            rel="noopener noreferrer"
            id="cta-whatsapp-btn"
            className="flex items-center gap-2 px-6 py-3.5 border border-white/40 hover:border-white hover:bg-white/5 text-white font-mono text-xs font-bold tracking-wider rounded-xl transition-all cursor-pointer uppercase active:scale-95"
          >
            <MessageSquare className="w-4 h-4" />
            WHATSAPP
          </a>

        </div>

        {/* Small Diagnostic Status details on the bottom */}
        <div className="pt-6 border-t border-white/10 font-mono text-[9px] text-white/50 tracking-wider flex flex-wrap justify-center gap-x-6 gap-y-2">
          <span>SECURE_SHELL: CONNECTED</span>
          <span>GATEWAY_LATENCY: OK</span>
          <span>EMAIL_ADDR: {email}</span>
        </div>

      </div>
    </SectionLayout>
  );
}
