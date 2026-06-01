import React, { useState } from "react";
import { X, FileText, Download, Check, Printer, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface CvDownloadModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function CvDownloadModal({ isOpen, onClose }: CvDownloadModalProps) {
  const [downloadingFormat, setDownloadingFormat] = useState<string | null>(null);

  // Resume content in markdown format
  const cvMarkdown = `# Muhammad Abdul Latif
Embedded Systems & IoT Engineer
Email: mal533894@gmail.com | Phone: +62 822-xxxx-xxxx | Location: Indonesia

================================================================================

PROFESSIONAL SUMMARY
--------------------
Analytical and dedicated Embedded Systems and IoT Engineer with proven expertise 
in reliable firmware development, industrial communication protocols, and low-power 
hardware systems. Experienced in implementing end-to-end integration of RS485 
networks, custom PCB prototyping, and secure telemetry data pipelines. Broad 
programming base in C/C++ alongside FreeRTOS and bare-metal architectures to build 
highly resilient industrial applications.

TECHNICAL SKILLS
----------------
- Languages: C/C++, Python, Assembly, Bash
- MCUs & Architectures: ESP32-S3/WROOM, STM32F4xx, Arduino, Raspberry Pi, AVR
- Protocols & Buses: Modbus RTU/TCP, RS485, UART, SPI, I2C, CAN, TCP/IP, MQTT
- Real-Time & HAL: FreeRTOS task prioritization, Bare-Metal HAL Register coding, 
  custom watchdog systems, interrupt handling
- Design Tools: KiCad (schematic capture and multi-layer routing), Soldering & 
  Hot-Air rework, logic analyzers, oscilloscopes

PROFESSIONAL EXPERIENCE
-----------------------
IoT / Embedded Systems Engineer | Industrial Automation Systems
[Present Deployments // Active]
- Specialize in industrial IoT gateways and robust telemetry firmware.
- Design cellular backhaul gateways routing multi-drop Modbus registers to 
  remote web endpoints.
- Create low-power sleep telemetry algorithms extending field storage energy 
  life cycles by 200%.
- Configure custom multi-core task parameters in FreeRTOS to handle high priority 
  real-time sensor queues safely.

Embedded Research & Development | Robotics Research Group
[Foundation Years // Exploratory]
- Explored diverse embedded architectures focusing on STM32 C-based bare-metal 
  programming and sensor loop integration on high-speed robot chassis.
- Engineered low level UART driver frameworks, logic level translations, and SPI 
  peripheral hooks.
- Programmed responsive real-time PID controls for motor feedback loops.
- Designed and soldered multi-sensor PCB expansion cap shields.

ST-402 WATER TELEMETRY GATEWAY FEATURE
--------------------------------------
- High speed telemetry hub using cellular fallback and opto-isolated SPI buses 
  to poll robust registers safely in extreme environment scenarios.

================================================================================
Generated via Muhammad Abdul Latif Embedded Systems Portfolio Workspace.
`;

  // Resume content in plain text structure
  const cvPlainText = `================================================================================
                    MUHAMMAD ABDUL LATIF -- RESUME & DIAGNOSTIC SHEET
================================================================================
ROLE: Embedded Systems & IoT Engineer
E-MAIL: mal533894@gmail.com
LOCATION: Indonesia
SYS_ACTIVE: TRUE.elf

--------------------------------------------------------------------------------
[01] COGNITIVE SUMMARY
--------------------------------------------------------------------------------
Dedicated and analytical Embedded Systems and IoT Engineer centered around robust 
and secure firmware development, custom printed circuit board (PCB) designs, and 
long-term field-deployed communication circuits. Specialized in building ESP32, 
STM32, and low-power sensor networks running real-world telemetry tasks.

--------------------------------------------------------------------------------
[02] TECHNICAL ARCHITECTURES
--------------------------------------------------------------------------------
* MCUs:          ESP32-S3, STM32F407, STM32F103, ATmega328P
* PROTOCOLS:      Modbus RTU, RS485, RS232, SPI, I2C, UART, CAN, TCP/IP, MQTT
* REAL-TIME OS:   FreeRTOS, custom microcontrollers polling schedulers
* FIRMWARE WORK:  C/C++ Bare-Metal HAL registers, custom state machines, watchdogs
* HARDWARE:       KiCad multi-layer PCB design, logic analyzers diagnostic, DSO probes

--------------------------------------------------------------------------------
[03] INDUSTRIAL PLACEMENT HISTORY
--------------------------------------------------------------------------------
1. IoT Gateway Firmware Specialist | Industrial Automation Systems
   [Present Deployments // Active]
   - Built industrial gateways supporting multi-drop Modbus lines to LTE routers.
   - Reduced telemetry system standby current by 200% via custom sleep loops.
   - Scheduled real-time telemetry queues inside RTOS multi-core task threads.

2. Embedded R&D Engineer | Robotics Research Group
   [Foundation Years // Exploratory]
   - Developed driver layers for serial transceiver busses.
   - Tuned real-time hardware timers for motor encoder PID navigation controls.
   - Fabricated Custom Expansion Shields for rapid field prototype testing.

--------------------------------------------------------------------------------
[04] FIELDBOOT SPECIAL DEPLOYMENT
--------------------------------------------------------------------------------
* ST-402 telemetry gateway containing opto-isolated bus parameters and failsafe 
  dual memory backup partitions for high humidity field environments.

================================================================================
Generated and verified securely. END OF FILE.
`;

  const handleDownloadMarkdown = () => {
    setDownloadingFormat("markdown");
    setTimeout(() => {
      const blob = new Blob([cvMarkdown], { type: "text/markdown;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = "Muhammad_Abdul_Latif_CV.md";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setDownloadingFormat(null);
    }, 600);
  };

  const handleDownloadPlainText = () => {
    setDownloadingFormat("plaintext");
    setTimeout(() => {
      const blob = new Blob([cvPlainText], { type: "text/plain;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = "Muhammad_Abdul_Latif_CV_Diagnostic.txt";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setDownloadingFormat(null);
    }, 600);
  };

  const handlePrintPdf = () => {
    // Generate styled printable window matching browser native print-to-pdf.
    const printWindow = window.open("", "_blank");
    if (!printWindow) return;

    printWindow.document.write(`
      <html>
        <head>
          <title>Muhammad_Abdul_Latif_CV</title>
          <style>
            body {
              font-family: 'Courier New', Courier, monospace;
              color: #111;
              line-height: 1.5;
              padding: 40px;
              max-width: 800px;
              margin: 0 auto;
              font-size: 13px;
            }
            .header {
              text-align: center;
              border-bottom: 2px solid #e28743;
              padding-bottom: 12px;
              margin-bottom: 25px;
            }
            .header h1 {
              margin: 0 0 5px 0;
              font-size: 24px;
              letter-spacing: 1px;
            }
            .header p {
              margin: 3px 0;
              color: #555;
            }
            .section-title {
              font-weight: bold;
              font-size: 14px;
              color: #885200;
              border-bottom: 1px solid #ddd;
              padding-bottom: 4px;
              margin-top: 25px;
              margin-bottom: 12px;
              text-transform: uppercase;
              letter-spacing: 0.5px;
            }
            .job {
              margin-bottom: 18px;
            }
            .job-header {
              display: flex;
              justify-content: space-between;
              font-weight: bold;
            }
            .job-org {
              color: #555;
              font-style: italic;
              font-size: 12px;
            }
            .job-period {
              font-size: 11px;
              color: #e28743;
            }
            ul {
              margin: 6px 0;
              padding-left: 18px;
            }
            li {
              margin-bottom: 4px;
            }
            @media print {
              body {
                padding: 20px;
                font-size: 12px;
              }
              .section-title {
                color: #000;
                border-bottom-color: #000;
              }
            }
          </style>
        </head>
        <body>
          <div class="header">
            <h1>MUHAMMAD ABDUL LATIF</h1>
            <p>Embedded Systems & IoT Engineer</p>
            <p>Email: mal533894@gmail.com | Location: Indonesia</p>
            <p>Security Status: Certified Hardware Prototyper // active.elf</p>
          </div>

          <div class="section-title">01. Professional Summary</div>
          <p>
            Dedicated and analytical Embedded Systems and IoT Engineer with proven experience designing highly-reliable hardware, optimized firmware drivers, and secure, responsive telemetry loops. Expert in multi-drop RS485 systems, low-power sleep state parameters, FreeRTOS multitask schedules, and bare-metal register operations.
          </p>

          <div class="section-title">02. Technical Core Competencies</div>
          <ul>
            <li><strong>MCUs & Processors:</strong> ESP32-S3, ESP32-WROOM, STM32F407, STM32F103, ATmega328P, AVR architectures</li>
            <li><strong>Protocols / Transceivers:</strong> Modbus RTU/TCP, RS485 differential loop, UART, SPI opto-isolated, I2C, CAN, MQTT</li>
            <li><strong>Real-Time OS:</strong> FreeRTOS (multi-core task allocations, queues, and semaphores)</li>
            <li><strong>Firmware Engineering:</strong> HAL peripheral configuration, low-power deep sleep cycles, C++ custom state engines</li>
            <li><strong>Hardware Instrumentation:</strong> KiCad multi-layer layouts, oscilloscope signaling diagnostics, logic analyzer traces</li>
          </ul>

          <div class="section-title">03. Professional Journey</div>
          
          <div class="job">
            <div class="job-header">
              <span>IoT & Embedded Systems Specialist</span>
              <span class="job-period">Present Deployments</span>
            </div>
            <div class="job-org">Industrial Automation Systems</div>
            <ul>
              <li>Specialized in industrial IoT gateway integrations and robust firmware deployments.</li>
              <li>Engineered cellular backhaul gateways routing multi-drop Modbus serial registers safely to network endpoints.</li>
              <li>Successfully slashed field terminal standby current parameters by 200% via modular sleep scheduling.</li>
              <li>Optimized FreeRTOS task prioritization thresholds to manage rapid, real-time sensor polling queues.</li>
            </ul>
          </div>

          <div class="job">
            <div class="job-header">
              <span>Embedded Research & Development Engineer</span>
              <span class="job-period">Foundation Years</span>
            </div>
            <div class="job-org">Robotics Research Group</div>
            <ul>
              <li>Programmed C-based bare-metal STM32 firmware and integrated optical and navigation sensors.</li>
              <li>Engineered robust real-time PID controls for motor feedback loop velocity adjustments.</li>
              <li>Designed and soldered secure PCB expansion shields for sensor communication bridges.</li>
              <li>Created fast UART driver frameworks, peripheral hooks, and voltage translation adapters.</li>
            </ul>
          </div>

          <div class="section-title">04. Selected Achievements & Deployments</div>
          <ul>
            <li><strong>ST-402 Telemetry Hub:</strong> Deployed secure water monitoring gateway featuring high reliability SPI polling and cellular fallback backup queues.</li>
            <li><strong>Failsafe Systems:</strong> Programmed multi-drop RS485 transceiver with hardware guard watchdog protections that avoid frame collision and EMI interference.</li>
          </ul>

          <script>
            window.onload = function() {
              window.print();
            }
          </script>
        </body>
      </html>
    `);
    printWindow.document.close();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 bg-on-surface-dark/60 backdrop-blur-xs flex items-center justify-center p-4 z-[100] overflow-y-auto">
          {/* Backdrop Click */}
          <div className="absolute inset-0 cursor-pointer" onClick={onClose} />

          {/* Modal Container */}
          <motion.div
            initial={{ scale: 0.95, y: 15, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.95, y: 15, opacity: 0 }}
            className="bg-white rounded-xl border border-orange-200 w-full max-w-xl shadow-2xl overflow-hidden relative z-10"
          >
            {/* Modal Header */}
            <div className="bg-[#f7f9fb] border-b border-orange-150 px-6 py-4 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-brand-primary flex items-center justify-center text-white">
                  <FileText className="w-4 h-4" />
                </div>
                <div>
                  <span className="font-mono text-[9px] text-brand-primary block font-black tracking-widest uppercase">
                    SYS_EXPORT_SERVICE
                  </span>
                  <h3 className="font-sans font-extrabold text-sm text-on-surface-dark tracking-wide mt-0.5">
                    DOWNLOAD CURRICULUM VITAE (CV)
                  </h3>
                </div>
              </div>

              <button
                onClick={onClose}
                className="p-1.5 rounded-lg hover:bg-orange-50 text-on-surface-variant transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Content */}
            <div className="p-6 space-y-6">
              
              <div className="text-center space-y-2">
                <p className="font-sans text-xs text-on-surface-variant leading-relaxed">
                  Select your preferred document format to download or print the official technical profile card for <strong className="text-on-surface-dark">Muhammad Abdul Latif</strong>.
                </p>
              </div>

              {/* Grid block sizes */}
              <div className="space-y-3">
                
                {/* PDF Print Option */}
                <button
                  onClick={handlePrintPdf}
                  className="w-full bg-[#fcfdfe] hover:bg-orange-50/40 p-4 rounded-xl border border-orange-200/50 hover:border-interface-orange text-left flex items-start gap-4 transition-all group cursor-pointer"
                >
                  <div className="w-10 h-10 rounded-lg bg-orange-100/40 border border-orange-100 flex items-center justify-center text-brand-primary group-hover:bg-interface-orange group-hover:text-white transition-all shrink-0">
                    <Printer className="w-5 h-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <span className="font-sans font-extrabold text-sm text-on-surface-dark group-hover:text-brand-primary transition-colors">
                        PDF // PRINT DOCUMENT
                      </span>
                      <span className="font-mono text-[9px] bg-emerald-50 text-emerald-700 border border-emerald-100 px-1.5 py-0.5 rounded font-bold uppercase">
                        RECOMMENDED
                      </span>
                    </div>
                    <p className="font-sans text-xs text-on-surface-variant leading-relaxed mt-1">
                      Launches the sleek, styled browser print client. Ideal for directly exporting clean, industry-standard paper or digital PDF resumes.
                    </p>
                  </div>
                </button>

                {/* Markdown Options */}
                <button
                  onClick={handleDownloadMarkdown}
                  className="w-full bg-[#fcfdfe] hover:bg-orange-50/40 p-4 rounded-xl border border-orange-200/50 hover:border-interface-orange text-left flex items-start gap-4 transition-all group cursor-pointer"
                >
                  <div className="w-10 h-10 rounded-lg bg-orange-100/40 border border-orange-100 flex items-center justify-center text-brand-primary group-hover:bg-interface-orange group-hover:text-white transition-all shrink-0">
                    {downloadingFormat === "markdown" ? (
                      <Check className="w-5 h-5 text-emerald-500 animate-pulse" />
                    ) : (
                      <Download className="w-5 h-5" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <span className="font-sans font-extrabold text-sm text-on-surface-dark group-hover:text-brand-primary transition-colors block">
                      Markdown File (.md)
                    </span>
                    <p className="font-sans text-xs text-on-surface-variant leading-relaxed mt-1">
                      Perfect for importing into GitHub profiles, README portfolios, digital logs, or personal offline code diaries.
                    </p>
                  </div>
                </button>

                {/* Plain-text diagnostics */}
                <button
                  onClick={handleDownloadPlainText}
                  className="w-full bg-[#fcfdfe] hover:bg-orange-50/40 p-4 rounded-xl border border-orange-200/50 hover:border-interface-orange text-left flex items-start gap-4 transition-all group cursor-pointer"
                >
                  <div className="w-10 h-10 rounded-lg bg-orange-100/40 border border-orange-100 flex items-center justify-center text-brand-primary group-hover:bg-interface-orange group-hover:text-white transition-all shrink-0">
                    {downloadingFormat === "plaintext" ? (
                      <Check className="w-5 h-5 text-emerald-500 animate-pulse" />
                    ) : (
                      <Download className="w-5 h-5" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <span className="font-sans font-extrabold text-sm text-on-surface-dark group-hover:text-brand-primary transition-colors block">
                      Secure Plain-Text (.txt)
                    </span>
                    <p className="font-sans text-xs text-on-surface-variant leading-relaxed mt-1">
                      High-density schematic view designed to be universally compatible with old-school terminal views and ATS screening devices.
                    </p>
                  </div>
                </button>

              </div>

            </div>

            {/* Modal Footer */}
            <div className="bg-[#f7f9fb] border-t border-orange-150 px-6 py-3 flex items-center justify-between text-[11px] font-mono text-on-surface-variant">
              <span>EXPORT_SECURE_CHANNEL: ONLINE</span>
              <button
                onClick={onClose}
                className="px-4 py-1 bg-brand-primary text-white hover:bg-opacity-90 font-mono text-xs font-bold rounded cursor-pointer transition-all"
              >
                CLOSE_IO.bin
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
