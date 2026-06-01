import React, { useState } from "react";
import { FolderGit2, Settings, Compass, Monitor, Radio, Disc, Play, Video } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import SectionLayout from "./ui/SectionLayout";
import SectionHeader from "./ui/SectionHeader";
import Card from "./ui/Card";
import StatusChip from "./ui/StatusChip";

import rescueRobotImg from "../assets/images/rescue_robot_1779377654555.png";
import waterTelemetryImg from "../assets/images/water_telemetry_1779377680183.png";

interface Project {
  id: string;
  title: string;
  category: "production" | "prototype" | "robotics";
  status: "active" | "optimal" | "testing" | "prototype";
  statusText: string;
  description: string;
  image?: string;
  tags: string[];
  icon?: any;
  techDetail?: string;
  systemID: string;
  youtubeId?: string;
  gdriveId?: string;
}

export default function FeaturedDeployments() {
  const [filter, setFilter] = useState<"all" | "production" | "prototype" | "robotics">("all");
  const [selectedDetails, setSelectedDetails] = useState<string | null>(null);

  const projects: Project[] = [
    {
      id: "rescue-robot",
      title: "Earthquake Victim Search & Rescue Robot",
      category: "robotics",
      status: "testing",
      statusText: "DISASTER RESPONSE UNIT",
      description: "An autonomous disaster-response robot designed to assist in searching for earthquake victims in hazardous environments. It combines tank-wheel mobility, thermal detection, and real-time visual mapping to improve search efficiency in debris and low-light conditions.",
      image: rescueRobotImg,
      tags: ["ROBOTICS", "RASBERRY PI 4", "THERMAL VISION", "DISASTER RESPONSE", "AUTONOMOUS NAVIGATION", "SENSOR INTEGRATION"],
      techDetail: "Autonomous robot prototype for earthquake victim detection with thermal imaging and YOLO in hazardous environments.",
      systemID: "SYS_RSC_ROBOT_0X44",
      gdriveId: "1Lt5HBje9zEOrcYlIKvv_pAO4tJirMx_i"
    },
    {
      id: "water-telemetry",
      title: "IoT Smart Water Monitoring System",
      category: "production",
      status: "active",
      statusText: "ACTIVE DEPLOYMENT",
      description: "Telemetry unit utilizing ESP32, SIM7600 (4G), and RS485/Modbus. Provides continuous chemical toxicity logging, ultrasonic liquid depth tracking, and solenoid valve flow feedback safely published to MQTT.",
      image: waterTelemetryImg,
      tags: ["ESP32", "SIM7600/4G", "RS485", "MODBUS", "MQTT", "FLOW SENSORS"],
      techDetail: "ESP32-based smart water meter monitoring system for real-time water usage tracking.",
      systemID: "SYS_H2O_TELEM_0X92"
    },
    {
      id: "Street Lighting",
      title: "Smart Street Lighting System",
      category: "prototype",
      status: "testing",
      statusText: "SYSTEMS",
      description: "Real-time monitoring and controling system.",
      tags: ["ESP32", "LED DRIVER", "GSM", "DIMMER", "POWER MONITORING"],
      icon: Compass,
      techDetail: "Smart street lighting controller for remote monitoring and energy optimization.",
      systemID: "SYS_SL_VTRK_0X1A"
    },
    {
      id: "gps-tracker",
      title: "GPS Vehicle Tracker System",
      category: "prototype",
      status: "testing",
      statusText: "SYSTEMS",
      description: "Real-time tracking system.",
      tags: ["GPS", "GSM", "VEHICLE"],
      icon: Compass,
      techDetail: "GPS tracking system for real-time vehicle monitoring and diagnostic.",
      systemID: "SYS_GPS_VTRK_0X1A"
    },
  ];

  const filteredProjects = projects.filter((p) => {
    if (filter === "all") return true;
    return p.category === filter;
  });

  return (
    <SectionLayout id="deployments" className="bg-white">
      <SectionHeader
        index="04"
        title="FEATURED DEPLOYMENTS"
        icon={FolderGit2}
        subtitle="Production-Grade Embedded Architectures"
        description="Showcasing standard hardware designs, firmware builds, and field-tested telemetry nodes."
        rightElement={
          <div className="flex flex-wrap gap-2 pt-2 md:pt-0">
            {["all", "production", "prototype", "robotics"].map((tab) => (
              <button
                key={tab}
                onClick={() => setFilter(tab as any)}
                className={`px-3 py-1.5 rounded-lg font-mono text-[11px] font-bold uppercase transition-all tracking-wider cursor-pointer ${
                  filter === tab
                    ? "bg-brand-primary text-white scale-102"
                    : "bg-orange-50/50 text-[#544433] hover:bg-orange-100 border border-transparent hover:border-orange-200"
                }`}
              >
                {tab === "all" ? "ALL SYSTEMS" : tab === "production" ? "ACTIVE DEPLOYMENT" : tab === "prototype" ? "UTILITY NODES" : tab === "robotics" ? "ROBOTICS" : tab}
              </button>
            ))}
          </div>
        }
      />

      {/* Projects Grid Render */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Main Large Visual Card Grid - Col span 8 */}
        <div className="lg:col-span-8 space-y-8">
          <AnimatePresence mode="popLayout">
            {filteredProjects.filter(p => p.image).map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                className="bg-white rounded-xl border border-orange-200/60 overflow-hidden shadow-xs hover:border-interface-orange transition-all hover:shadow-lg group"
              >
                <div className="grid grid-cols-1 md:grid-cols-12">
                  {/* Visual Card Image */}
                  <div className="md:col-span-5 relative h-[220px] md:h-full min-h-[220px] overflow-hidden bg-gray-50 border-r border-orange-100/50">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-700"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-linear-to-t from-black/20 via-transparent to-transparent pointer-events-none"></div>
                  </div>

                  {/* Visual Card Content */}
                  <div className="p-6 md:col-span-7 flex flex-col justify-between space-y-4">
                    <div className="space-y-4">
                      {/* Status Marker block */}
                      <div className="flex flex-wrap items-center gap-2">
                        <StatusChip
                          status={project.status}
                          statusText={project.statusText}
                          badge={`#${project.systemID}`}
                        />
                        {(project.youtubeId || project.gdriveId) && (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-red-50 border border-red-100 font-mono text-[9px] font-black text-red-600 uppercase tracking-wider">
                            <Video className="w-3 h-3 text-red-600 animate-pulse shrink-0" />
                            DEMO VIDEO ACTIVE
                          </span>
                        )}
                      </div>

                      {/* Title */}
                      <h4 className="font-sans font-extrabold text-lg text-on-surface-dark group-hover:text-brand-primary transition-colors">
                        {project.title}
                      </h4>

                      {/* Description */}
                      <p className="font-sans text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                        {project.description}
                      </p>
                    </div>

                    {/* Capabilities chips */}
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {project.tags.map((tag, tIdx) => (
                        <span key={tIdx} className="px-2 py-0.5 bg-[#f7f9fb] border border-orange-200/30 text-[9px] font-mono text-on-surface-variant rounded">
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Technical Specs Accordion Trigger */}
                    <div className="pt-2 border-t border-orange-100 flex items-center justify-between">
                      <button
                        onClick={() => setSelectedDetails(selectedDetails === project.id ? null : project.id)}
                        className="text-[10px] font-mono text-brand-primary font-extrabold flex items-center gap-1 hover:text-interface-orange transition-colors cursor-pointer uppercase text-left"
                      >
                        {project.youtubeId || project.gdriveId ? (
                          <Play className="w-3.5 h-3.5 text-red-600 animate-pulse fill-red-600" />
                        ) : (
                          <Settings className="w-3.5 h-3.5 animate-spin-slow" />
                        )}
                        {selectedDetails === project.id 
                          ? (project.youtubeId || project.gdriveId ? "CLOSE INSPECTION & VIDEO STREAM //" : "HIDE SCHEMATIC METRICS //")
                          : (project.youtubeId || project.gdriveId ? "WATCH DEMO VIDEO & INSPECT //" : "INSPECT SCHEMATIC METRICS //")
                        }
                      </button>
                    </div>

                  </div>
                </div>

                {/* Accordion content */}
                <AnimatePresence>
                  {selectedDetails === project.id && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="bg-[#f7f9fb]/80 border-t border-orange-100 p-5 font-mono text-xs overflow-hidden"
                    >
                      {project.youtubeId && (
                        <div className="mb-5 bg-white p-4 rounded-xl border border-orange-200/60 shadow-xs max-w-4xl mx-auto">
                          <div className="flex items-center justify-between mb-3 border-b border-orange-100 pb-2">
                            <span className="text-[#885200] font-bold text-[10px] uppercase flex items-center gap-1.5">
                              <span className="w-2.5 h-2.5 rounded-full bg-red-600 animate-ping shrink-0" style={{ boxShadow: "0 0 8px #dc2626" }}></span>
                              DEMO_STREAM: victim_search_rescue_system.bin
                            </span>
                            <span className="text-[9px] text-gray-400 font-mono hidden sm:inline">
                              STREAM_SOURCE: YOUTUBE_HUART
                            </span>
                          </div>
                          <div className="relative w-full aspect-video rounded-lg overflow-hidden bg-black border border-orange-150 shadow-lg">
                            <iframe
                              src={`https://www.youtube.com/embed/${project.youtubeId}?rel=0&autoplay=0`}
                              title={`${project.title} Video Demonstration`}
                              className="absolute inset-0 w-full h-full"
                              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                              allowFullScreen
                            ></iframe>
                          </div>
                        </div>
                      )}

                      {project.gdriveId && (
                        <div className="mb-5 bg-white p-4 rounded-xl border border-orange-200/60 shadow-xs max-w-4xl mx-auto">
                          <div className="flex items-center justify-between mb-3 border-b border-orange-100 pb-2">
                            <span className="text-[#885200] font-bold text-[10px] uppercase flex items-center gap-1.5">
                              <span className="w-2.5 h-2.5 rounded-full bg-blue-600 animate-ping shrink-0" style={{ boxShadow: "0 0 8px #2563eb" }}></span>
                              DEMO_STREAM: victim_search_rescue_system.bin
                            </span>
                            <span className="text-[9px] text-gray-400 font-mono hidden sm:inline">
                              STREAM_SOURCE: G_DRIVE_DATASTREAM
                            </span>
                          </div>
                          <div className="relative w-full aspect-video rounded-lg overflow-hidden bg-black border border-orange-150 shadow-lg">
                            <iframe
                              src={`https://drive.google.com/file/d/${project.gdriveId}/preview`}
                              title={`${project.title} Video Demonstration`}
                              className="absolute inset-0 w-full h-full"
                              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                              allowFullScreen
                            ></iframe>
                          </div>
                        </div>
                      )}

                      <div className="bg-white p-4 rounded-md border border-orange-100 space-y-1.5">
                        <span className="text-brand-primary font-bold block text-[10px] uppercase">
                          // DESCRIPTION
                        </span>
                        <p className="text-on-surface-variant leading-relaxed text-[11px]">
                          {project.techDetail}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Secondary Telemetry Table / Grid - Col span 4 */}
        <div className="lg:col-span-4 space-y-6">
          <span className="font-mono text-[10px] font-extrabold text-[#544433] tracking-widest uppercase block border-b border-orange-100 pb-2">
            CORE SYSTEM MODULES
          </span>

          <div className="space-y-4">
            <AnimatePresence mode="popLayout">
              {filteredProjects.filter(p => !p.image).map((pSub) => {
                const IconComp = pSub.icon;
                return (
                  <motion.div
                    key={pSub.id}
                    layout
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="bg-[#f7f9fb]/40 p-5 rounded-lg border border-orange-200/40 hover:border-interface-orange hover:bg-white transition-all cursor-pointer group"
                    onClick={() => setSelectedDetails(selectedDetails === pSub.id ? null : pSub.id)}
                  >
                    <div className="flex items-start gap-3.5 justify-between">
                      <div className="flex items-start gap-3 justify-start">
                        <div className="w-8 h-8 rounded bg-orange-50 border border-orange-100/40 text-brand-primary flex items-center justify-center group-hover:bg-interface-orange group-hover:text-white transition-colors flex-shrink-0 mt-0.5">
                          <IconComp className="w-4 h-4" />
                        </div>
                        <div>
                          <span className="font-mono text-[9px] font-bold text-brand-primary tracking-widest block uppercase mb-1">
                            {pSub.statusText}
                          </span>
                          <h5 className="font-sans font-bold text-sm text-on-surface-dark group-hover:text-brand-primary transition-colors leading-snug">
                            {pSub.title}
                          </h5>
                        </div>
                      </div>
                      <span className="font-mono text-[9.5px] text-gray-400 font-bold block mt-1">
                        #{pSub.systemID.slice(-4)}
                      </span>
                    </div>

                    <p className="font-sans text-xs text-on-surface-variant leading-relaxed mt-2.5">
                      {pSub.description}
                    </p>

                    <div className="flex flex-wrap gap-1 mt-3">
                      {pSub.tags.map((tg, tgIdx) => (
                        <span key={tgIdx} className="text-[9px] font-mono font-medium tracking-wide bg-white px-1.5 py-0.5 rounded border border-orange-200/10 text-on-surface-variant">
                          {tg}
                        </span>
                      ))}
                    </div>

                    {/* Mini Accordion */}
                    {selectedDetails === pSub.id && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="mt-3 pt-3 border-t border-orange-100 font-mono text-[10.5px] text-on-surface-variant leading-normal"
                      >
                        <span className="text-brand-primary font-bold block mb-1 text-[9px]">// DESCRIPTION</span>
                        {pSub.techDetail}
                      </motion.div>
                    )}
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        </div>
        
      </div>
    </SectionLayout>
  );
}

