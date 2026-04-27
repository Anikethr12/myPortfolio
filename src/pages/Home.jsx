import React, { Suspense, lazy } from "react";
import { Navbar } from "../components/Navbar";
import { ThemeToggle } from "../components/ThemeToggle";
import { HeroSection } from "../components/HeroSection";
import { AboutSection } from "../components/AboutSection";
import { SkillsSection } from "../components/SkillsSection";
import { ExperienceSection } from "../components/ExperienceSection";
import { Footer } from "../components/Footer";

import { RecognitionSection } from "../components/RecognitionSection";
import { ProjectsSection } from "../components/ProjectsSection";
import { ContactSection } from "../components/ContactSection";
import { AuditTerminal } from "../components/AuditTerminal";

// Lazy load only the canvas background
const DragonBackground = lazy(() => import("@/components/DragonBackground").then(m => ({ default: m.DragonBackground })));

export const Home = () => {
  return (
    <div className="min-h-screen w-full bg-[#020617] text-zinc-100 font-mono selection:bg-cyan-500/30">
      {/* Background Effects */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <Suspense fallback={<div className="fixed inset-0 bg-[#020617]" />}>
          <DragonBackground />
        </Suspense>
      </div>

      <Navbar />

      {/* Main Content Area */}
      <main 
        id="main-scroll-area" 
        className="h-screen overflow-y-auto overflow-x-hidden relative scroll-smooth custom-scrollbar z-10 pt-20"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-8 py-12 flex flex-col gap-24 relative z-10 pb-32">
          <HeroSection />
          
          <div className="flex flex-col gap-32">
            <AboutSection />
            <SkillsSection />
            <ExperienceSection />
            <RecognitionSection />
            <ProjectsSection />
            <AuditTerminal />
            <ContactSection />
          </div>
        </div>
        
        <Footer />

        {/* Cyber Scanline Overlay */}
        <div className="fixed inset-0 pointer-events-none z-[999] opacity-[0.03] bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_4px,3px_100%]" />
      </main>
    </div>
  );
};
