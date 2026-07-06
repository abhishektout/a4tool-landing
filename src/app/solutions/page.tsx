"use client";

import { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import Solves from "@/components/Solves";
import IndustrySolutions from "@/components/IndustrySolutions";
import FooterCTA from "@/components/FooterCTA";
import Footer from "@/components/Footer";
import { ModuleKey } from "@/components/Onboarding";

export default function SolutionsPage() {
  const [activeSelections, setActiveSelections] = useState<ModuleKey[]>([]);
  const [hydrated, setHydrated] = useState(false);
  
  useEffect(() => {
    const saved = localStorage.getItem("a4tool_selections");
    if (saved) {
      try { setActiveSelections(JSON.parse(saved)); } catch (e) {}
    }
    setHydrated(true);
  }, []);

  const handleUpdateSelections = (selections: ModuleKey[]) => {
    setActiveSelections(selections);
    localStorage.setItem("a4tool_selections", JSON.stringify(selections));
  };

  const handleResetOnboarding = () => {
    localStorage.removeItem("a4tool_onboarded");
    localStorage.removeItem("a4tool_selections");
    window.location.href = "/";
  };

  if (!hydrated) return null;

  return (
    <div className="relative min-h-screen bg-background text-foreground antialiased selection:bg-blue-600 selection:text-white">
      <Navbar 
        activeSelections={activeSelections} 
        onUpdateSelections={handleUpdateSelections} 
        onResetOnboarding={handleResetOnboarding} 
      />
      <main className="relative pt-">
        <Solves />
        <IndustrySolutions />
        <FooterCTA />
      </main>
      <Footer />
    </div>
  );
}
