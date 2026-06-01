import React from "react";
import { motion } from "motion/react";

export default function Stats() {
  const stats = [
    { value: "94", label: "ACTIVE MODBUS DEVICE DEPLOYMENTS" },
    { value: "4", label: "MULTIPLE IOT SYSTEMS DEVELOPED" },
    { value: "5", label: "EMBEDDED FIRMWARE PROJECTS" },
    { value: "6", label: "PCB & HARDWARE INTEGRATIONS" }
  ];

  return (
    <section className="border-b border-orange-200/40 bg-white">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-orange-100 py-8 lg:py-10">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="flex flex-col items-center text-center p-6 lg:p-8 space-y-2 first:pt-4 last:pb-4 lg:pt-8 lg:pb-8"
            >
              <div className="font-sans font-extrabold text-3xl sm:text-4xl text-brand-primary tracking-tight">
                {stat.value}
              </div>
              <div className="font-mono text-[10px] sm:text-[11px] text-on-surface-variant font-bold tracking-widest max-w-[180px] leading-relaxed">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
