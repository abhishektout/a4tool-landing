"use client";

import { useState, useEffect } from "react";
import dynamic from "next/dynamic";
import type { ModuleKey } from "@/components/Onboarding";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import SEOMarkup from "@/components/SEOMarkup";

const Onboarding = dynamic(() => import("@/components/Onboarding"));
const Challenges = dynamic(() => import("@/components/Challenges"));
const RoleBasedExperience = dynamic(() => import("@/components/RoleBasedExperience"));
const FooterCTA = dynamic(() => import("@/components/FooterCTA"));
const Footer = dynamic(() => import("@/components/Footer"));
const ShapeGrid = dynamic(() => import("@/Animations/ShapeGrid"), { ssr: false });

export default function Home() {
  const [activeSelections, setActiveSelections] = useState<ModuleKey[]>([]);
  const [showOnboarding, setShowOnboarding] = useState<boolean>(true);
  const [hydrated, setHydrated] = useState<boolean>(false);

  // Check onboarding status on mount
  useEffect(() => {
    const isCompleted = localStorage.getItem("a4tool_onboarded");
    const saved = localStorage.getItem("a4tool_selections");

    if (isCompleted && saved) {
      try {
        const parsed = JSON.parse(saved);
        setActiveSelections(parsed);
        setShowOnboarding(false);
      } catch (e) {
        setShowOnboarding(true);
      }
    } else {
      setShowOnboarding(true);
    }
    setHydrated(true);
  }, []);

  const handleOnboardingComplete = (selections: ModuleKey[]) => {
    setActiveSelections(selections);
    setShowOnboarding(false);
  };

  const handleUpdateSelections = (selections: ModuleKey[]) => {
    setActiveSelections(selections);
    localStorage.setItem("a4tool_selections", JSON.stringify(selections));
  };

  const handleResetOnboarding = () => {
    localStorage.removeItem("a4tool_onboarded");
    localStorage.removeItem("a4tool_selections");
    setActiveSelections([]);
    setShowOnboarding(true);
  };

  // Prevent hydration flash
  if (!hydrated) {
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-slate-900 text-slate-400">
        <div className="flex flex-col items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-white animate-pulse" />
          <span className="text-xs font-semibold tracking-wider font-mono">Initializing A4Tool Workspace...</span>
        </div>
      </div>
    );
  }

  if (showOnboarding) {
    return <Onboarding onComplete={handleOnboardingComplete} />;
  }

  return (
    <div className="relative min-h-screen bg-background text-foreground antialiased selection:bg-blue-600 selection:text-white overflow-x-hidden">
      {/* SHAPEGRID BACKGROUND */}
      <div className="fixed inset-0 z-0 w-full h-full opacity-50 dark:opacity-80 mix-blend-luminosity dark:mix-blend-normal pointer-events-auto">
        <ShapeGrid
          direction="diagonal"
          speed={0.2}
          squareSize={50}
          borderColor="rgba(59, 130, 246, 0.15)"
          hoverFillColor="rgba(59, 130, 246, 0.25)"
          shape="hexagon"
          hoverTrailAmount={6}
        />
      </div>

      <div className="relative z-10 flex flex-col min-h-screen">
        {/* Schema LD-JSON Markup */}
        <SEOMarkup />

        {/* Floating Customize Pill (Mobile Only or additional control) */}
        <div className="fixed bottom-6 right-6 z-40 md:hidden">
          <button
            onClick={handleResetOnboarding}
            className="flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-slate-900 border border-slate-800 text-xs font-bold text-white shadow-xl hover:bg-slate-800 transition-all active:scale-95"
          >
            <span>Change Preferences</span>
          </button>
        </div>

        <Navbar
          activeSelections={activeSelections}
          onUpdateSelections={handleUpdateSelections}
          onResetOnboarding={handleResetOnboarding}
        />

        <main className="relative">
          {/* SECTION 1: DYNAMIC HERO */}
          <Hero
            activeSelections={activeSelections}
            onSetSelection={(key) => handleUpdateSelections([key])}
          />

          {/* VIDEO SHOWCASE SECTION */}
          <div className="w-[80%] max-w-[1920px] mx-auto pb-12 md:pb-24">
            <figure className="w-full m-0 rounded-2xl overflow-hidden shadow-2xl border border-slate-200 dark:border-slate-800">
              <video
                className="w-full h-auto object-cover"
                style={{ aspectRatio: '1920 / 950' }}
                width="1920"
                height="950"
                autoPlay
                loop
                muted
                playsInline
                preload="auto"
                src="/Generated%20video%201%20-%20MERGE%20-%20Videobolt.net.mp4"
              />
            </figure>
          </div>

          {/* SECTION 2: REAL BUSINESS CHALLENGES (Your Priority) */}
          <Challenges activeSelections={activeSelections} showOnlyPriority={true} />

          {/* SECTION 3: ROLE BASED EXPERIENCE */}
          <RoleBasedExperience />

          {/* SECTION 8: FINAL CTA */}
          <FooterCTA />
        </main>

        <Footer />
      </div>
    </div>
  );
}
