"use client";

import { useState, useEffect } from "react";
import Onboarding, { ModuleKey } from "@/components/Onboarding";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Challenges from "@/components/Challenges";
import Solves from "@/components/Solves";
import ProductShowcase from "@/components/ProductShowcase";
import WorkforceLifecycle from "@/components/WorkforceLifecycle";
import WhySwitch from "@/components/WhySwitch";
import IndustrySolutions from "@/components/IndustrySolutions";
import CustomerOutcomes from "@/components/CustomerOutcomes";
import Pricing from "@/components/Pricing";
import FooterCTA from "@/components/FooterCTA";
import Footer from "@/components/Footer";
import SEOMarkup from "@/components/SEOMarkup";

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
    <div className="relative min-h-screen bg-background text-foreground antialiased selection:bg-blue-600 selection:text-white">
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

        {/* SECTION 2: REAL BUSINESS CHALLENGES */}
        <Challenges activeSelections={activeSelections} />

        {/* SECTION 3: HOW A4TOOL SOLVES IT */}
        <Solves />

        {/* SECTION 4: PRODUCT SHOWCASE */}
        <ProductShowcase />

        {/* SECTION 4.5: WORKFORCE LIFECYCLE */}
        <WorkforceLifecycle />

        {/* SECTION 4.6: WHY COMPANIES SWITCH */}
        <WhySwitch />

        {/* SECTION 5: INDUSTRY SOLUTIONS */}
        <IndustrySolutions />

        {/* SECTION 6: CUSTOMER OUTCOMES */}
        <CustomerOutcomes />

        {/* SECTION 7: PRICING */}
        <Pricing />

        {/* SECTION 8: FINAL CTA */}
        <FooterCTA />
      </main>

      <Footer />
    </div>
  );
}
