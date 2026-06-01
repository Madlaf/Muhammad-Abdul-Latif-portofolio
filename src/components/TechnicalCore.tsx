import React from "react";
import { Cpu, Cable, Radio, Terminal } from "lucide-react";
import SectionLayout from "./ui/SectionLayout";
import SectionHeader from "./ui/SectionHeader";
import Card from "./ui/Card";

export default function TechnicalCore() {
  const coreCompetencies = [
    {
      title: "Firmware Architecture",
      description: "Developing modular, asynchronous C/C++ firmware for ESP32 and STM32 platforms with RTOS support.",
      icon: Cpu,
    },
    {
      title: "Industrial Communication",
      description: "Robust implementation of RS485, Modbus RTU/TCP, and CAN-bus protocols for stable field operations.",
      icon: Cable,
    },
    {
      title: "IoT Telemetry Systems",
      description: "End-to-end data pipelines using MQTT and 4G/LTE modules for real-time remote monitoring and control.",
      icon: Radio,
    }
  ];

  return (
    <SectionLayout id="core" className="bg-[#f7f9fb]">
      <SectionHeader
        index="01"
        title="TECHNICAL CORE"
        icon={Terminal}
      />

      {/* Core Description + Stack Cards Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-16">
        
        {/* Conceptual Description Box */}
        <div className="lg:col-span-4 space-y-4">
          <h3 className="font-sans font-extrabold text-2xl sm:text-3xl text-on-surface-dark tracking-tight">
            PCB Design & Microcontroller Programming
          </h3>
          <p className="font-sans text-sm sm:text-base text-on-surface-variant leading-relaxed">
            Focused on designing custom electronic PCBs and writing microcontroller firmware. My core experience lies in building practical IoT devices, integrating RS485 sensors, and designing reliable power systems with lithium-ion battery backups.
          </p>
          <div className="p-4 bg-orange-50/40 border border-orange-100 rounded-lg hidden lg:block">
            <span className="font-mono text-[10px] font-bold text-brand-primary uppercase block mb-1">
              SYSTEM PHILOSOPHY:
            </span>
            <span className="font-sans text-[11.5px] text-on-surface-variant leading-relaxed block">
              "Hardware is only as reliable as its error handling. Every interrupt must be guarded, every transaction must have timeout constraints."
            </span>
          </div>
        </div>

        {/* Cards Grid list (Firmware, Protocols, Telemetry) */}
        <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          {coreCompetencies.map((comp, idx) => {
            const IconComp = comp.icon;
            return (
              <Card
                key={idx}
                minHeight="180px"
                className="group flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="w-10 h-10 rounded-lg bg-orange-50 flex items-center justify-center text-brand-primary group-hover:bg-interface-orange group-hover:text-white transition-colors">
                    <IconComp className="w-5 h-5" />
                  </div>
                  <div className="space-y-2">
                    <h4 className="font-sans font-bold text-sm text-on-surface-dark group-hover:text-brand-primary transition-colors">
                      {comp.title}
                    </h4>
                    <p className="font-sans text-xs text-on-surface-variant leading-relaxed">
                      {comp.description}
                    </p>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </SectionLayout>
  );
}

