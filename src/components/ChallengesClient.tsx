"use client";

import { useState, useEffect } from "react";
import Cookies from "js-cookie";
import type { ModuleKey } from "@/components/Onboarding";
import Challenges from "@/components/Challenges";

interface ChallengesClientProps {
  initialSelections: ModuleKey[];
}

export default function ChallengesClient({ initialSelections }: ChallengesClientProps) {
  const [activeSelections, setActiveSelections] = useState<ModuleKey[]>(initialSelections);

  useEffect(() => {
    // Read the latest selections from cookies on mount
    const loadSelections = () => {
      const saved = Cookies.get("a4tool_selections");
      if (saved) {
        try {
          setActiveSelections(JSON.parse(saved));
        } catch { }
      }
    };

    // Sync on mount in case cookie changed after server render
    loadSelections();

    // Listen for cross-component selection updates (e.g. from Navbar personalization dropdown)
    window.addEventListener("a4tool_selections_updated", loadSelections);
    return () => window.removeEventListener("a4tool_selections_updated", loadSelections);
  }, []);

  return <Challenges activeSelections={activeSelections} />;
}
