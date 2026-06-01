import React, { useState } from "react";
import { Grid, Eye, Cpu, Sliders, ListCollapse, X, Download, AlertCircle, FileText, Maximize2, Layers, Code, Check } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import SectionLayout from "./ui/SectionLayout";
import SectionHeader from "./ui/SectionHeader";
import Card from "./ui/Card";

// PCB image generated from user's upload
import pcbImage from "../assets/images/pcb_layout_1780288318984.png";
import assemblyImg from "../assets/images/hw_assembly.png";

interface SlideSpec {
  label: string;
  value: string;
}

interface EngineeringSlide {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  icon: any;
  description: string;
  image?: string;
  placeholderText?: string;
  specs: SlideSpec[];
}

export default function EngineeringGallery() {
  const [activeSlideId, setActiveSlideId] = useState<string>("pcb");
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  React.useEffect(() => {
    const handleSlideEvent = (e: Event) => {
      const customEvent = e as CustomEvent<string>;
      if (customEvent.detail) {
        setActiveSlideId(customEvent.detail);
      }
    };
    window.addEventListener("changeSlide", handleSlideEvent);
    return () => window.removeEventListener("changeSlide", handleSlideEvent);
  }, []);

  const slides: EngineeringSlide[] = [
    {
      id: "pcb",
      title: "PCB LAYOUTS & TRACES",
      subtitle: "Custom PCB for RTU Smart Water Meter System",
      category: "HARDWARE DESIGN",
      icon: Grid,
      description: "Designed a custom RS485 data receiver PCB for smart water meter applications, including power supply architecture with load-sharing functionality between a 20W 5V/4A Hi-Link AC-DC converter and dual 18650 lithium-ion batteries to ensure continuous system operation.",
      image: pcbImage,
      specs: [
        { label: "Board Dimension", value: "49mm x 34mm // Dual layer" },
        { label: "Substrate", value: "FR-4 Standard TG135 // 1.6mm thickness" },
        { label: "Power Input", value: "HLK-20M05 AC-DC + 2x Baterry 18650 with load sharing schematic" },
        { label: "MCU Support", value: "ESP32-WROOM 32U" },
        { label: "Communication Support", value: "Industrial Communication RS485 " },
        { label: "Network Support", value: "SIM7670E 4G Module" }
      ]
    },
    {
      id: "firmware",
      title: "FIRMWARE CONFIGURATION",
      subtitle: "Low-latency registry scheduler & Modbus signal drivers for ESP32",
      category: "C/C++ EMBEDDED SOURCE",
      icon: Code,
      description: "Embedded software program optimized for the smart water meter receiver. Highly modular task handles polling of flowmeter registers via Modbus RTU, decodes floating point values, packs parameters into JSON, handles firmware updates, and optimizes power usage using ESP32 deep sleep states.",
      placeholderText: "REPLACED_BY_CODE_VIEWER",
      specs: [
        { label: "MCU Family", value: "ESP32-WROOM-32UE // Mono Core 240MHz" },
        { label: "Core RTOS", value: "FreeRTOS task framework" },
        { label: "Protocol", value: "Modbus RTU master protocol (8N1)" },
        { label: "UART Baudrate", value: "9600 bps // Industry sensor rate" },
        { label: "Low Power States", value: "Deep Sleep Timer & Load-Path Isolation" }
      ]
    },
    {
      id: "assembly",
      title: "PHYSICAL HARDWARE ASSEMBLY & BOM",
      subtitle: "Component registry & industrial-grade footprints matching on custom PCB",
      category: "ASSEMBLY INDEX",
      icon: ListCollapse,
      description: "Fully optimized industrial-grade component assembly layout. Features standard dual-layer SMT assembly, integrated battery holder, and reliable through-hole mounting for primary power components.",
      image: assemblyImg,
      specs: [
        { label: "U4 [WIFI-SMD]", value: "ESP32-WROOM-32UE (4MB) MCU" },
        { label: "U10 [PWRM-TH]", value: "HLK-20MXX 20W AC-DC Core" },
        { label: "P1 [SIM7670E]", value: "SIM7670E 4G LTE Module" },
        { label: "U6 [TPS61088]", value: "TPS61088 Synchronous Boost" },
        { label: "U2 [TP4056-USB]", value: "TP4056-USB Battery Charger" },
        { label: "U9 [AMS1117]", value: "AMS1117-SOT223 3.3V LDO" },
        { label: "BT1 [BK-18650]", value: "BK-18650-PC4 Dual Holder" },
        { label: "Q1 [AO3401_SOT23]", value: "AO3401 P-Channel MOSFET" },
        { label: "Q2,Q4 [SOT-23-3]", value: "AO3400A NMOS / MMBT2222ALT1G" },
        { label: "F1,F2 [PTC-1206]", value: "PTCSMD-W Resettable Fuses" },
        { label: "C4 [16V 1000UF]", value: "1000uF Electrolytic Capacitor" },
        { label: "C3,C7 [CAP_470UF]", value: "470uF Through-Hole Capacitors" },
        { label: "U7,U8 [C0805]", value: "10uF Ceramic Capacitors" },
        { label: "C1,C2,C5,C6,C8", value: "1uF / 100uF Tant / 100nF" },
        { label: "D1,D2 [SMA]", value: "SS36A Schottky Diodes" },
        { label: "R1-R8, R16-R20", value: "0603 Resistors (1k, 2k, 2k2, 10k, 100k)" },
        { label: "U1,U11 [2-PIN]", value: "AC PORT / DC PORT Terminals" },
        { label: "J1 [FTDI_HEADER]", value: "FTDI Programming Connector" },
        { label: "EN, FLASH [SMT]", value: "DTSM-3X-SMT Tactile Switches" },
        { label: "EN-2 [R-ANGLE]", value: "Right Angle Tact 6x6x7mm" },
        { label: "1 [RS485-TTL]", value: "RS485-TTL Transceiver Converter" },
        { label: "COM, NET, PWR", value: "Status Indicators 1x2 Header LED" }
      ]
    }
  ];

  const activeSlide = slides.find(s => s.id === activeSlideId) || slides[0];
  const SlideIcon = activeSlide.icon;

  return (
    <>
      <SectionLayout id="gallery" className="bg-[#f7f9fb]">
        <SectionHeader
          index="05"
          title="ENGINEERING GALLERY"
          icon={Grid}
          subtitle="Hardware Blueprint Slides & Technical Specs"
          description="Explore high-fidelity engineering blueprints, logical code specs, signals capture, and hardware assembly. Use the tab controller below to slide through active hardware configurations."
        />

        {/* Tab Controls */}
        <div className="flex flex-wrap gap-2.5 mb-8 justify-center sm:justify-start">
          {slides.map(slide => {
            const Icon = slide.icon;
            const isActive = slide.id === activeSlideId;
            return (
              <button
                key={slide.id}
                onClick={() => setActiveSlideId(slide.id)}
                className={`flex items-center gap-2 px-4 py-2.5 font-mono text-xs font-bold uppercase rounded-lg border transition-all cursor-pointer ${
                  isActive
                    ? "bg-brand-primary text-white border-brand-primary shadow-sm"
                    : "bg-white text-on-surface-variant border-orange-100 hover:bg-orange-50/50 hover:text-brand-primary"
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                {slide.category.split(" ")[0]}
              </button>
            );
          })}
        </div>

        {/* Slide Window container */}
        <div className="bg-white rounded-xl border border-orange-150 shadow-md overflow-hidden grid grid-cols-1 lg:grid-cols-12 min-h-[480px]">
          
          {/* Visual Presentation side (Col span 7) */}
          <div className="lg:col-span-7 bg-[#12161a] border-b lg:border-b-0 lg:border-r border-orange-150 p-6 flex flex-col justify-between relative min-h-[300px] lg:min-h-0">
            {/* Slide Header Indicator */}
            <div className="flex items-center justify-between mb-4 z-10">
              <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-[#fff9f0]/10 border border-[#ffecd1]/10 font-mono text-[9px] font-black text-[#ffecd1] uppercase tracking-wider">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-primary animate-pulse shrink-0"></span>
                COMPARTMENT: {activeSlide.category}
              </span>
              <span className="text-[10px] text-gray-500 font-mono">
                SLIDE_{activeSlide.id.toUpperCase()}.bin
              </span>
            </div>

            {/* Main Visual Display */}
            <div className="flex-1 flex items-center justify-center py-4 relative z-10 w-full h-full">
              {activeSlide.id === "firmware" ? (
                <div className="w-full text-left bg-[#0d1117] rounded-lg border border-gray-800 shadow-xl overflow-hidden flex flex-col h-[340px] font-mono text-[10px] sm:text-[10.5px]">
                  {/* Editor Header Tab */}
                  <div className="flex bg-[#161b22] border-b border-[#21262d] px-3 py-2 justify-between items-center select-none text-[9px] text-[#8b949e]">
                    <div className="flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-[#ff5f56]"></span>
                      <span className="w-2 h-2 rounded-full bg-[#ffbd2e]"></span>
                      <span className="w-2 h-2 rounded-full bg-[#27c93f]"></span>
                      <div className="ml-2 px-3 py-1 bg-[#0d1117] border-t border-x border-[#21262d] rounded-t text-[#c9d1d9] flex items-center gap-1.5 font-bold">
                        <Code className="w-3 h-3 text-brand-primary" />
                        query_task_flow.cpp
                      </div>
                    </div>
                    <span className="text-[8px] tracking-wider font-extrabold uppercase text-[#58a6ff]">SRC_DIR // ESP32_METER</span>
                  </div>
                  
                  {/* Code workspace with line numbers */}
                  <div 
                    className="flex-1 overflow-y-auto p-3 flex leading-relaxed select-text selection:bg-orange-950/50 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                    style={{ scrollbarWidth: "none" }}
                  >
                    {/* Line Numbers */}
                    <div className="text-right text-[#484f58] pr-3 border-r border-[#21262d] select-none text-[9.5px] space-y-0.5">
                      {Array.from({ length: 27 }).map((_, idx) => (
                        <div key={idx}>{idx + 1}</div>
                      ))}
                    </div>
                    {/* Highlighted code lines */}
                    <div 
                      className="pl-3 overflow-x-auto flex-1 font-mono text-[#c9d1d9] space-y-0.5 whitespace-pre pr-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                      style={{ scrollbarWidth: "none" }}
                    >
                      <div><span className="text-[#ff7b72]">void</span> <span className="text-[#d2a8ff]">queryModbusTask</span>() &#x007B;</div>
                      <div>  <span className="text-[#ff7b72]">uint16_t</span> dataBuffer[<span className="text-[#79c0ff]">8</span>]; <span className="text-[#8b949e]">// telemetry cache</span></div>
                      <div>  <span className="text-[#ff7b72]">bool</span> success = <span className="text-[#79c0ff]">false</span>;</div>
                      <div></div>
                      <div>  <span className="text-[#ff7b72]">for</span> (<span className="text-[#ff7b72]">uint8_t</span> i = <span className="text-[#79c0ff]">0</span>; i &lt;= <span className="text-[#79c0ff]">2</span>; i++) &#x007B;</div>
                      <div>    <span className="text-[#d2a8ff]">LOG</span>(<span className="text-[#a5d6ff]">&quot;Querying Modbus Registry...&quot;</span>);</div>
                      <div>    master.<span className="text-[#d2a8ff]">query</span>(telegram[i]);</div>
                      <div>    </div>
                      <div>    <span className="text-[#ff7b72]">unsigned long</span> t_start = <span className="text-[#d2a8ff]">millis</span>();</div>
                      <div>    <span className="text-[#ff7b72]">while</span> (master.<span className="text-[#d2a8ff]">getState</span>() != <span className="text-[#79c0ff]">COM_IDLE</span>) &#x007B;</div>
                      <div>      master.<span className="text-[#d2a8ff]">poll</span>();</div>
                      <div>      <span className="text-[#ff7b72]">if</span> (<span className="text-[#d2a8ff]">millis</span>() - t_start &gt; <span className="text-[#79c0ff]">2000</span>) <span className="text-[#ff7b72]">break</span>;</div>
                      <div>    &#x007D;</div>
                      <div></div>
                      <div>    <span className="text-[#ff7b72]">if</span> (master.<span className="text-[#d2a8ff]">getState</span>() == <span className="text-[#79c0ff]">COM_IDLE</span>) &#x007B;</div>
                      <div>      <span className="text-[#ff7b72]">for</span> (<span className="text-[#ff7b72]">int</span> j = <span className="text-[#79c0ff]">0</span>; j &lt; <span className="text-[#79c0ff]">8</span>; j++) &#x007B;</div>
                      <div>        dataBuffer[j] = au16data[j];</div>
                      <div>      &#x007D;</div>
                      <div>      success = <span className="text-[#79c0ff]">true</span>;</div>
                      <div>    &#x007D;</div>
                      <div>    <span className="text-[#d2a8ff]">delay</span>(<span className="text-[#79c0ff]">200</span>); <span className="text-[#8b949e]">// safety inter-query delay</span></div>
                      <div>  &#x007D;</div>
                      <div></div>
                      <div>  <span className="text-[#ff7b72]">if</span> (success) &#x007B;</div>
                      <div>    <span className="text-[#ff7b72]">float</span> Debit = <span className="text-[#d2a8ff]">reg_to_float</span>(dataBuffer[<span className="text-[#79c0ff]">0</span>], dataBuffer[<span className="text-[#79c0ff]">1</span>]);</div>
                      <div>    <span className="text-[#ff7b72]">float</span> V = <span className="text-[#d2a8ff]">reg_to_dec</span>(dataBuffer[<span className="text-[#79c0ff]">3</span>], dataBuffer[<span className="text-[#79c0ff]">2</span>]) * <span className="text-[#d2a8ff]">getPrecision</span>();</div>
                      <div></div>
                      <div>    <span className="text-[#d2a8ff]">sendHttpPost</span>(timestamp, V, Debit, voltageLevel);</div>
                      <div>    <span className="text-[#d2a8ff]">esp_deep_sleep_start</span>();</div>
                      <div>  &#x007D;</div>
                      <div>&#x007D;</div>
                    </div>
                  </div>
                </div>
              ) : activeSlide.image ? (
                <div className="relative group max-w-full max-h-[380px] rounded-lg overflow-hidden border border-gray-800 shadow-md bg-black">
                  <img
                    src={activeSlide.image}
                    alt={activeSlide.title}
                    referrerPolicy="no-referrer"
                    className="object-contain w-full h-full max-h-[380px] hover:scale-102 transition-transform duration-300"
                  />
                  <button
                    onClick={() => setIsLightboxOpen(true)}
                    className="absolute bottom-3 right-3 p-1.5 bg-black/70 hover:bg-black/90 text-white rounded border border-gray-700/55 transition-all text-xs font-mono font-bold flex items-center gap-1.5 pointer-events-auto cursor-pointer"
                  >
                    <Maximize2 className="w-3.5 h-3.5" />
                    ZOOM
                  </button>
                </div>
              ) : (
                <div className="w-full max-w-md aspect-[4/3] rounded-lg border border-dashed border-gray-700 bg-gray-900/40 p-6 flex flex-col justify-between font-mono text-center relative selection:bg-orange-900">
                  <div className="text-left text-[9px] text-[#22c55e]/60">
                    // GRAPHIC_PLACEHOLDER_LOADED
                  </div>
                  <div className="my-auto space-y-4">
                    <div className="w-12 h-12 rounded-full border border-gray-700/70 border-dashed flex items-center justify-center mx-auto text-orange-200/50">
                      <SlideIcon className="w-5 h-5 animate-pulse" />
                    </div>
                    <div className="text-[10.5px] leading-relaxed text-gray-400 whitespace-pre-wrap select-none px-4">
                      {activeSlide.placeholderText}
                    </div>
                  </div>
                  <div className="text-right text-[8px] text-gray-600">
                    STATUS_WAIT: SUB_TURN_IMAGE
                  </div>
                </div>
              )}
            </div>

            {/* Note subtle footer */}
            <div className="text-[10px] font-mono text-gray-500 mt-4 border-t border-gray-800/40 pt-2 flex items-center gap-1.5 select-none z-10">
              <AlertCircle className="w-3.5 h-3.5 text-brand-primary" />
              <span>Diagnostic source loop verified over 100% hardware match.</span>
            </div>
          </div>

          {/* Specs Details side (Col span 5) */}
          <div className="lg:col-span-5 p-6 md:p-8 flex flex-col justify-between bg-white text-on-surface-dark">
            <div className="space-y-6">
              <div>
                <span className="font-mono text-[10px] font-extrabold text-brand-primary block tracking-widest uppercase mb-1.5">
                  {activeSlide.category} // STATS
                </span>
                <h3 className="font-sans font-extrabold text-xl leading-tight text-on-surface-dark uppercase">
                  {activeSlide.title}
                </h3>
                <p className="font-sans text-[11.5px] text-gray-500 font-bold leading-relaxed mt-1">
                  {activeSlide.subtitle}
                </p>
              </div>

              <p className="font-sans text-xs text-on-surface-variant leading-relaxed">
                {activeSlide.description}
              </p>

              {/* Specs Table */}
              <div className="space-y-2.5">
                <div className="divide-y divide-orange-100 font-mono text-[11px] text-on-surface-dark max-h-[200px] overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-orange-200">
                  {activeSlide.specs.map((spec, i) => (
                    <div key={i} className="py-2 flex justify-between gap-4">
                      <span className="text-gray-400 select-none">{spec.label}</span>
                      <span className="text-right font-bold text-on-surface-dark">{spec.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Interaction Action Button */}
            <div className="pt-6 border-t border-orange-50 mt-6 md:mt-8 flex items-center justify-between">
              <span className="text-[10px] font-mono text-gray-400 select-none">
                SPEC_MATCH_STABLE: OK
              </span>
              {activeSlide.id === "firmware" ? (
                <button
                  onClick={() => {
                    const sampleCode = `/**
 * @file query_task_flow.cpp
 * @brief ESP32 Smart Water Meter - Modbus Query Cycle
 */
#include <Arduino.h>

void queryModbusTask() {
  uint16_t dataBuffer[8]; // telemetry cache
  bool success = false;

  for (uint8_t i = 0; i <= 2; i++) {
    LOG("Querying Modbus Registry...");
    master.query(telegram[i]);
    
    unsigned long t_start = millis();
    while (master.getState() != COM_IDLE) {
      master.poll();
      if (millis() - t_start > 2000) break;
    }

    if (master.getState() == COM_IDLE) {
      for (int j = 0; j < 8; j++) {
        dataBuffer[j] = au16data[j];
      }
      success = true;
    }
    delay(200); // safety inter-query delay
  }

  if (success) {
    float Debit = reg_to_float(dataBuffer[0], dataBuffer[1]);
    float V = reg_to_dec(dataBuffer[3], dataBuffer[2]) * getPrecision();

    sendHttpPost(timestamp, V, Debit, voltageLevel);
    esp_deep_sleep_start();
  }
}
`;
                    const blob = new Blob([sampleCode], { type: "text/plain" });
                    const url = URL.createObjectURL(blob);
                    const a = document.createElement("a");
                    a.href = url;
                    a.download = "query_task_flow.cpp";
                    a.click();
                  }}
                  className="flex items-center gap-1.5 px-4 py-2 bg-brand-primary hover:bg-opacity-90 text-white font-mono text-xs font-bold rounded-lg cursor-pointer transition-all active:scale-95 shadow-sm"
                >
                  <Download className="w-3.5 h-3.5" />
                  PULL_DRIVER.CPP
                </button>
              ) : activeSlide.image ? (
                <button
                  onClick={() => setIsLightboxOpen(true)}
                  className="flex items-center gap-1.5 px-4 py-2 bg-[#ffecd1] hover:bg-[#fff9f0] border border-orange-200 text-[#885200] font-mono text-xs font-bold rounded-lg cursor-pointer transition-all active:scale-95"
                >
                  <Maximize2 className="w-3.5 h-3.5" />
                  INSPECT_FULLSCREEN
                </button>
              ) : (
                <span className="text-[10px] font-mono text-brand-primary p-1 bg-orange-50 border border-orange-100 rounded">
                  WAITING_FOR_DATA_STREAM
                </span>
              )}
            </div>
          </div>

        </div>
      </SectionLayout>

      {/* Lightbox Modal overlay for full res slide image zoom */}
      <AnimatePresence>
        {isLightboxOpen && activeSlide.image && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-on-surface-dark/95 backdrop-blur-xs flex flex-col items-center justify-center p-4 z-[110] overflow-y-auto"
          >
            {/* Backdrop click to exit */}
            <div className="absolute inset-0 cursor-pointer" onClick={() => setIsLightboxOpen(false)} />

            {/* Lightbox visual frame */}
            <motion.div
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.95 }}
              className="max-w-5xl w-full flex flex-col relative z-20"
            >
              <div className="flex justify-between items-center text-white mb-3 font-mono text-xs">
                <div>
                  <span className="text-brand-primary font-bold mr-2 uppercase">// {activeSlide.category}</span>
                  <span className="text-gray-400 font-bold hidden sm:inline">{activeSlide.title}</span>
                </div>
                <button
                  onClick={() => setIsLightboxOpen(false)}
                  className="p-1 rounded bg-white/10 hover:bg-white/20 hover:text-brand-primary transition-all text-white flex items-center justify-center gap-1 cursor-pointer font-bold border border-white/10"
                >
                  <X className="w-4 h-4" />
                  <span className="text-[10px] pr-1">CLOSE</span>
                </button>
              </div>

              <div className="bg-black/40 border border-gray-800 rounded-xl overflow-hidden p-3 flex justify-center items-center shadow-2xl relative">
                <img
                  src={activeSlide.image}
                  alt={activeSlide.title}
                  referrerPolicy="no-referrer"
                  className="max-h-[80vh] object-contain rounded-lg w-full"
                />
              </div>
              
              <div className="text-center text-gray-500 font-mono text-[10px] mt-2 select-none">
                USE MOUSE WHEEL OR DOUBLE TAP TO PAN // TOUCH CONTROLS ENABLED
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
