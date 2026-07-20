"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import Navbar from "@/components/Navbar";
import type { ModuleKey } from "@/components/Onboarding";

import Cookies from "js-cookie";

/**
 * NavbarWrapper — the ONLY client component responsible for
 * reading/writing cookies/localStorage preference state.
 *
 * By isolating this logic here, all page files can be pure
 * Server Components, restoring SSR for all page content.
 */
export default function NavbarWrapper({ hideInitial = false }: { hideInitial?: boolean }) {
  const [activeSelections, setActiveSelections] = useState<ModuleKey[]>([]);
  const [isHidden, setIsHidden] = useState(hideInitial);
  const pathname = usePathname();

  // Read saved preferences from cookies on mount and when updated
  useEffect(() => {
    const loadSelections = () => {
      const saved = Cookies.get("a4tool_selections");
      if (saved) {
        try {
          setActiveSelections(JSON.parse(saved));
        } catch (e) {
          // Malformed JSON — silently ignore and start fresh
        }
      } else {
        setActiveSelections([]);
      }

      // Show navbar if onboarding is marked complete
      const isCompleted = Cookies.get("a4tool_onboarded") === "true";
      if (isCompleted) {
        setIsHidden(false);
      } else {
        setIsHidden(true);
      }
    };

    loadSelections();

    // Listen for custom event
    window.addEventListener("a4tool_selections_updated", loadSelections);
    return () => {
      window.removeEventListener("a4tool_selections_updated", loadSelections);
    };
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

  const isAuthPage = pathname === "/login" || pathname === "/signup";
  if (isHidden || isAuthPage) return null;

  return (
    <Navbar
      activeSelections={activeSelections}
      onUpdateSelections={handleUpdateSelections}
      onResetOnboarding={handleResetOnboarding}
    />
  );
}
