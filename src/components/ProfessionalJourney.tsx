import React from "react";
import { Milestone, Briefcase } from "lucide-react";
import { motion } from "motion/react";
import { TimelineEvent } from "../types";
import SectionLayout from "./ui/SectionLayout";
import SectionHeader from "./ui/SectionHeader";

export default function ProfessionalJourney() {
  const events: TimelineEvent[] = [
    {
      id: "present",
      period: "PRESENT DEPLOYMENTS // ACTIVE",
      title: "IoT / Embedded Systems Engineer",
      organization: "PT Langgeng Cipta Solusi",
      description: "Responsible for designing, developing, and deploying IoT-based smart water meter systems.",
      achievements: [
        "Developed and deployed a Smart Water Meter system, covering firmware development, hardware integration, and communication (RS485, 4G) for data transmission to server.",
        "Contributed to multi-location deployment projects in collaboration with West Java Provincial Bapenda, supporting installation and commissioning across 19 locations.",
        "Contributed to a city-scale deployment project with Bapenda Bandung, supporting implementation across 75 locations.",
        "Performed device testing, troubleshooting, and validation during field deployment to ensure reliable operation.",
        "Supported technical coordination for installation, system testing, and post-deployment monitoring.",
        "Collaborated with cross-functional teams to maintain system reliability, data accuracy, and device stability in real-world conditions."
      ]
    },
    {
      id: "foundation",
      period: "FOUNDATION YEARS // EXPLORATORY",
      title: "Internship Hardware Engineer",
      organization: "PT Indo Trans Teknologi",
      description: "Responsible for developing and deploying GPS tracker devices for vehicles.",
      achievements: [
        "Assembled GPS tracker hardware components and ensured proper system integration.",
        "Developed and customized firmware based on client requirements.",
        "Integrated GPS devices with the companys monitoring platform.",
        "Conducted real-world testing on vehicles to validate GPS accuracy, connectivity, and system performance.",
        "Performed troubleshooting and optimization to ensure reliable field operation."
      ]
    }
  ];

  return (
    <SectionLayout id="journey" className="bg-white">
      <SectionHeader
        index="06"
        title="PROFESSIONAL JOURNEY"
        icon={Milestone}
      />

      {/* Timeline Container */}
      <div className="relative max-w-3xl mx-auto pl-6 sm:pl-10">
        {/* Vertical Timing Line */}
        <div className="absolute top-0 bottom-0 left-1.5 sm:left-5 w-0.5 bg-orange-100"></div>

        <div className="space-y-16">
          {events.map((evt, idx) => (
            <motion.div
              key={evt.id}
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
              className="relative"
            >
              {/* Visual Connector Dot */}
              <div className="absolute -left-6 sm:-left-[24.5px] top-1 w-3.5 h-3.5 rounded-full bg-white border-2 border-interface-orange flex items-center justify-center">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-primary"></span>
              </div>

              <div className="space-y-4">
                {/* Timing Badge */}
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-3 py-1 bg-orange-50 border border-orange-200 text-brand-primary font-mono text-[9px] font-bold tracking-widest rounded-md uppercase">
                    {evt.period}
                  </span>
                  <div className="flex items-center gap-1.5 text-on-surface-variant font-mono text-[10px] uppercase font-bold">
                    <Briefcase className="w-3.5 h-3.5 text-gray-400" />
                    {evt.organization}
                  </div>
                </div>

                {/* Job Title */}
                <h3 className="font-sans font-extrabold text-xl text-on-surface-dark">
                  {evt.title}
                </h3>

                {/* Core description */}
                <p className="font-sans text-xs sm:text-sm text-on-surface-variant leading-relaxed max-w-2xl">
                  {evt.description}
                </p>

                {/* Bullet achievements list */}
                <ul className="space-y-2.5 pl-1 max-w-2xl">
                  {evt.achievements.map((ach, aIdx) => (
                    <li key={aIdx} className="flex items-start gap-2 text-xs text-on-surface-variant leading-relaxed">
                      <span className="text-interface-orange select-none mt-1 shrink-0 font-mono">▸</span>
                      <span>{ach}</span>
                    </li>
                  ))}
                </ul>

              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </SectionLayout>
  );
}

