import { cookies } from "next/headers";
import NavbarWrapper from "@/components/NavbarWrapper";
import Solves from "@/components/Solves";
import IndustrySolutions from "@/components/IndustrySolutions";
import FooterCTA from "@/components/FooterCTA";
import Footer from "@/components/Footer";
import type { ModuleKey } from "@/components/Onboarding";

/**
 * Maps user's primary onboarding selection to the matching Solves tab index.
 * SOLUTIONS array order: 0=payroll-engine, 1=tds-system, 2=compliance-cal,
 * 3=audit-docs, 4=asset-tracking, 5=auto-fnf
 */
const SELECTION_TO_INDEX: Partial<Record<ModuleKey, number>> = {
  payroll: 0,      // Smart Payroll Engine
  attendance: 2,   // Compliance Calendar (closest to attendance workflows)
  assets: 4,       // Asset Tracking
  recruitment: 5,  // Automated FNF (recruitment/onboarding)
};

export default async function SolutionsPage() {
  const cookieStore = await cookies();
  let initialIndex = 0;

  try {
    const saved = cookieStore.get("a4tool_selections")?.value;
    if (saved) {
      const selections: ModuleKey[] = JSON.parse(saved);
      // Use the first selection that maps to a solution index
      const primarySelection = selections.find((s) => s in SELECTION_TO_INDEX);
      if (primarySelection) {
        initialIndex = SELECTION_TO_INDEX[primarySelection] ?? 0;
      }
    }
  } catch { }

  return (
    <div className="relative min-h-screen bg-background text-foreground antialiased selection:bg-blue-600 selection:text-white">
      <NavbarWrapper />
      <main className="relative">
        <Solves initialIndex={initialIndex} />
        <IndustrySolutions />
        <FooterCTA />
      </main>
      <Footer />
    </div>
  );
}
