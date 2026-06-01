/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Stats from "./components/Stats";
import TechnicalCore from "./components/TechnicalCore";
import EngineeringApproach from "./components/EngineeringApproach";
import SystemCapabilities from "./components/SystemCapabilities";
import FeaturedDeployments from "./components/FeaturedDeployments";
import EngineeringGallery from "./components/EngineeringGallery";
import ProfessionalJourney from "./components/ProfessionalJourney";
import InitiateCollaboration from "./components/InitiateCollaboration";
import Footer from "./components/Footer";
import CvDownloadModal from "./components/CvDownloadModal";

export default function App() {
  const [isCvModalOpen, setIsCvModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#f7f9fb] text-on-surface-dark selection:bg-interface-orange selection:text-white overflow-x-hidden antialiased">
      {/* Dynamic Header */}
      <Navbar onOpenCvModal={() => setIsCvModalOpen(true)} />

      <main className="relative">
        {/* Telemetry Hero Block */}
        <Hero onOpenCvModal={() => setIsCvModalOpen(true)} />

        {/* Counter Stats badges */}
        <Stats />

        {/* Technical Core & Register Map Playground */}
        <TechnicalCore />

        {/* High-reliability values */}
        <EngineeringApproach />

        {/* System Capabilities list */}
        <SystemCapabilities />

        {/* Architectural Deliveries portfolio */}
        <FeaturedDeployments />

        {/* CAD Layouts & Oscilloscopes directories workspace */}
        <EngineeringGallery />

        {/* Career Timeline */}
        <ProfessionalJourney />

        {/* Call to action panel */}
        <InitiateCollaboration onOpenCvModal={() => setIsCvModalOpen(true)} />
      </main>

      {/* Global specifications Footer index */}
      <Footer />

      {/* CV Download workspace */}
      <CvDownloadModal isOpen={isCvModalOpen} onClose={() => setIsCvModalOpen(false)} />
    </div>
  );
}
