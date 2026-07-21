"use client";

import { useState, useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import { useInView } from "framer-motion";
import type { ModuleKey } from "@/components/Onboarding";

import Hero from "@/components/Hero";

import Cookies from "js-cookie";

/**
 * HomeClient — isolated Client Component for the home page.
 *
 * Contains only the logic that truly requires client-side state:
 * - Onboarding flow (reads/writes cookies)
 * - activeSelections passed to Hero and Challenges
 *
 * Everything outside this component (ShapeGrid, SEOMarkup, Footer etc.)
 * remains server-rendered in the parent page.tsx.
 */

import Onboarding from "@/components/Onboarding";
const Challenges = dynamic(() => import("@/components/Challenges"), { ssr: false });

interface HomeClientProps {
  /** Rendered by the server, passed through as a slot */
  children?: React.ReactNode;
  initialOnboarded?: boolean;
  initialSelections?: ModuleKey[];
}

export default function HomeClient({ initialOnboarded = false, initialSelections = [] }: HomeClientProps) {
  const [activeSelections, setActiveSelections] = useState<ModuleKey[]>(initialSelections);
  const [showOnboarding, setShowOnboarding] = useState<boolean>(!initialOnboarded);
  const videoRef = useRef(null);
  const isVideoInView = useInView(videoRef, { once: true, margin: "0px" });

  // Check onboarding status on mount as fallback in case server props are missing (e.g. static export)
  useEffect(() => {
    const loadSelections = () => {
      const saved = Cookies.get("a4tool_selections");
      if (saved) {
        try {
          setActiveSelections(JSON.parse(saved));
        } catch (e) { }
      } else {
        setActiveSelections([]);
      }
    };

    const isCompleted = Cookies.get("a4tool_onboarded");
    const saved = Cookies.get("a4tool_selections");

    if (isCompleted && saved) {
      try {
        setActiveSelections(JSON.parse(saved));
        setShowOnboarding(false);
      } catch (e) {
        setShowOnboarding(true);
      }
    }

    window.addEventListener("a4tool_selections_updated", loadSelections);
    return () => window.removeEventListener("a4tool_selections_updated", loadSelections);
  }, []);

  const handleOnboardingComplete = (selections: ModuleKey[]) => {
    setActiveSelections(selections);
    setShowOnboarding(false);
    window.dispatchEvent(new Event("a4tool_selections_updated"));
  };

  const handleUpdateSelections = (selections: ModuleKey[]) => {
    setActiveSelections(selections);
    Cookies.set("a4tool_selections", JSON.stringify(selections), { expires: 365, path: '/' });
    window.dispatchEvent(new Event("a4tool_selections_updated"));
  };

  const handleResetOnboarding = () => {
    Cookies.remove("a4tool_onboarded", { path: '/' });
    Cookies.remove("a4tool_selections", { path: '/' });
    setActiveSelections([]);
    setShowOnboarding(true);
    window.dispatchEvent(new Event("a4tool_selections_updated"));
  };

  // Render the homepage content by default for immediate FCP/SSR.
  // The Onboarding overlay will pop up after hydration if needed.
  return (
    <>
      {showOnboarding && <Onboarding onComplete={handleOnboardingComplete} />}


      {/* Floating Customize Pill (Mobile Only) */}
      <div className="fixed bottom-6 right-6 z-40 md:hidden">
        <button
          onClick={handleResetOnboarding}
          className="flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-white dark:bg-slate-800 border border-gray-100 dark:border-slate-700 text-xs font-bold text-gray-900 dark:text-white shadow-xl hover:bg-gray-50 dark:hover:bg-slate-700/50 transition-all active:scale-95"
        >
          <span>Change Preferences</span>
        </button>
      </div>



      <main className="relative">
        {/* SECTION 1: DYNAMIC HERO */}
        <Hero
          activeSelections={activeSelections}
          onSetSelection={(key) => handleUpdateSelections([key])}
        />

        {/* VIDEO SHOWCASE SECTION */}
        <div ref={videoRef} className="w-[80%] max-w-[1920px] mx-auto pb-12 md:pb-24">
          <figure className="w-full m-0 rounded-2xl overflow-hidden shadow-2xl border border-gray-100 dark:border-slate-700 bg-white dark:bg-slate-800 aspect-[1920/950]">
            {isVideoInView && (
              <video
                className="w-full h-full object-cover"
                width="1920"
                height="950"
                autoPlay
                loop
                muted
                playsInline
                preload="none"
                src="/Generated%20video%201%20-%20MERGE%20-%20Videobolt.net.mp4"
              />
            )}
          </figure>
        </div>

        {/* SECTION 2: REAL BUSINESS CHALLENGES */}
        <Challenges activeSelections={activeSelections} showOnlyPriority={true} />
      </main>
    </>
  );
}
