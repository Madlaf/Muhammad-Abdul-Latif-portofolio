import React from "react";
import { Layers } from "lucide-react";
import SectionLayout from "./ui/SectionLayout";
import SectionHeader from "./ui/SectionHeader";
import Card from "./ui/Card";

interface CapabilityTag {
  name: string;
}

interface CapabilitySection {
  title: string;
  items: CapabilityTag[];
  badge: string;
}

export default function SystemCapabilities() {
  const capabilities: CapabilitySection[] = [
    {
      title: "PHYSICAL LAYER",
      badge: "PHY_REG_0x10",
      items: [
        { name: "ESP32 / STM32" },
        { name: "SIM7600 (4G/LTE)" },
        { name: "PCB Design (EasyEDA)" },
        { name: "Soldering & Assembly" },
        { name: "Industrial Sensors" }
      ]
    },
    {
      title: "LOGIC LAYER",
      badge: "LOG_REG_0x20",
      items: [
        { name: "Embedded C/C++" },
        { name: "FreeRTOS" },
        { name: "Arduino Framework" },
        { name: "ESP-IDF" },
        { name: "Firmware Debugging" }
      ]
    },
    {
      title: "CONNECTIVITY",
      badge: "NET_REG_0x30",
      items: [
        { name: "RS485 / Modbus" },
        { name: "MQTT / HTTP" },
        { name: "I2C / SPI / UART" },
        { name: "Bluetooth BLE" },
        { name: "LoRa / WiFi" }
      ]
    }
  ];

  return (
    <SectionLayout id="capabilities" className="bg-[#f7f9fb]">
      <SectionHeader
        index="03"
        title="SYSTEM CAPABILITIES"
        icon={Layers}
      />

      {/* Capabilities 3-Column Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {capabilities.map((section, secIdx) => (
          <Card
            key={secIdx}
            className="flex flex-col justify-between"
          >
            {/* Category Header */}
            <div>
              <div className="mb-6 flex items-center justify-between border-b border-orange-100 pb-3">
                <h3 className="font-sans font-extrabold text-sm text-on-surface-dark tracking-wide">
                  {section.title}
                </h3>
                <span className="font-mono text-[9px] font-bold text-brand-primary tracking-widest uppercase">
                  {section.badge}
                </span>
              </div>

              {/* Tags Container */}
              <div className="flex flex-wrap gap-2.5">
                {section.items.map((item, itemIdx) => (
                  <div
                    key={itemIdx}
                    className="px-3 py-1.5 rounded-md font-mono text-xs cursor-default transition-colors duration-150 select-none border flex items-center gap-1.5 bg-[#f7f9fb] text-on-surface-variant border-orange-150 hover:bg-brand-primary hover:text-white hover:border-transparent group"
                  >
                    <span className="w-1 h-1 rounded-full bg-orange-400 group-hover:bg-white transition-colors duration-150"></span>
                    {item.name}
                  </div>
                ))}
              </div>
            </div>

          </Card>
        ))}
      </div>
    </SectionLayout>
  );
}

