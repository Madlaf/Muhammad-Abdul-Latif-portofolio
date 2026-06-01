import React from "react";
import { ShieldAlert, Zap, RadioReceiver, GitBranch } from "lucide-react";
import SectionLayout from "./ui/SectionLayout";
import SectionHeader from "./ui/SectionHeader";
import Card from "./ui/Card";

export default function EngineeringApproach() {
  const approaches = [
    {
      title: "Reliability-First Design",
      description: "Watchdog timers, error-handling routines, and fail-safe mechanisms are built into every layer of my firmware.",
      icon: ShieldAlert,
      badge: "FAULT_TOLERANT",
    },
    {
      title: "Efficient Power Management",
      description: "Optimization for battery-powered or energy-harvested nodes through deep-sleep cycles and low-power modes.",
      icon: Zap,
      badge: "LP_OPTIMIZED",
    },
    {
      title: "Communication Integrity",
      description: "Utilizing hardware isolation and software CRC checks to ensure industrial communication reliability in noisy environments.",
      icon: RadioReceiver,
      badge: "NOISE_IMMUNE",
    }
  ];

  return (
    <SectionLayout id="approach" className="bg-white">
      <SectionHeader
        index="02"
        title="ENGINEERING APPROACH"
        icon={GitBranch}
      />

      {/* Approach Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {approaches.map((approach, index) => {
          const IconComponent = approach.icon;
          return (
            <Card
              key={index}
              padded={false}
              className="flex flex-col items-center text-center p-8 bg-[#f7f9fb]/40 hover:bg-white group duration-300"
            >
              {/* Embedded Circle highlight */}
              <div className="w-14 h-14 rounded-full bg-orange-50 border border-orange-100 flex items-center justify-center text-brand-primary mb-6 group-hover:bg-interface-orange group-hover:text-white group-hover:border-transparent transition-all duration-300">
                <IconComponent className="w-6 h-6" />
              </div>

              <div className="space-y-4">
                {/* Small Mono Tag */}
                <span className="font-mono text-[9px] font-bold text-brand-primary tracking-widest uppercase block bg-orange-50 px-2 py-0.5 rounded-full w-fit mx-auto group-hover:bg-[#885200]/10 transition-colors">
                  {approach.badge}
                </span>

                {/* Title */}
                <h3 className="font-sans font-extrabold text-lg text-on-surface-dark group-hover:text-brand-primary transition-colors">
                  {approach.title}
                </h3>

                {/* Description */}
                <p className="font-sans text-xs sm:text-sm text-on-surface-variant leading-relaxed max-w-xs">
                  {approach.description}
                </p>
              </div>
            </Card>
          );
        })}
      </div>
    </SectionLayout>
  );
}

