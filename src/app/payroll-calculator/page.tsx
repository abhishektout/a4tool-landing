"use client";

import { useState, useEffect } from "react";
import Cookies from "js-cookie";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PayrollCalculatorContent from "@/components/PayrollCalculatorContent";
import { ModuleKey } from "@/components/Onboarding";
import FooterCTA from "@/components/FooterCTA";

export default function PayrollCalculatorPage() {
  const [activeSelections, setActiveSelections] = useState<ModuleKey[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const saved = Cookies.get("a4tool_selections");
    if (saved) {
      try { setActiveSelections(JSON.parse(saved)); } catch (e) { }
    }
    setHydrated(true);
  }, []);

  const handleUpdateSelections = (selections: ModuleKey[]) => {
    setActiveSelections(selections);
    Cookies.set("a4tool_selections", JSON.stringify(selections), { expires: 365, path: '/' });
    window.dispatchEvent(new Event("a4tool_selections_updated"));
  };

  const handleResetOnboarding = () => {
    Cookies.remove("a4tool_onboarded", { path: '/' });
    Cookies.remove("a4tool_selections", { path: '/' });
    window.dispatchEvent(new Event("a4tool_selections_updated"));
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
      <main className="relative">
        <PayrollCalculatorContent />
      </main>
      <FooterCTA />
      <Footer />
    </div>
  );
}
