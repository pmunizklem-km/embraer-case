"use client";

import { useState } from "react";
import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import ExecutiveDashboard from "@/components/ExecutiveDashboard";
import DataInputSystem from "@/components/DataInputSystem";
import PredictiveAI from "@/components/PredictiveAI";
import SmartSimulation from "@/components/SmartSimulation";
import InteractiveExplanation from "@/components/InteractiveExplanation";
import AIAssistant from "@/components/AIAssistant";
import BeforeAfter from "@/components/BeforeAfter";
import BenefitsResults from "@/components/BenefitsResults";
import Footer from "@/components/Footer";
import ParticleBackground from "@/components/ParticleBackground";

export default function Home() {
  const [showParticles] = useState(true);

  return (
    <>
      {showParticles && <ParticleBackground />}

      <div className="relative z-10">
        <Header />

        <main>
          <HeroSection />

          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-embraer-900/20 to-transparent pointer-events-none" />
            <ExecutiveDashboard />
          </div>

          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-embraer-950/30 to-transparent pointer-events-none" />
            <DataInputSystem />
          </div>

          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-embraer-900/20 to-transparent pointer-events-none" />
            <PredictiveAI />
          </div>

          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-embraer-950/30 to-transparent pointer-events-none" />
            <SmartSimulation />
          </div>

          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-embraer-900/20 to-transparent pointer-events-none" />
            <AIAssistant />
          </div>

          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-embraer-950/30 to-transparent pointer-events-none" />
            <InteractiveExplanation />
          </div>

          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-embraer-900/20 to-transparent pointer-events-none" />
            <BeforeAfter />
          </div>

          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-embraer-950/30 to-transparent pointer-events-none" />
            <BenefitsResults />
          </div>
        </main>

        <Footer />
      </div>
    </>
  );
}
