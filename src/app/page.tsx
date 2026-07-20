import { cookies } from "next/headers";
import dynamic from "next/dynamic";
import SEOMarkup from "@/components/SEOMarkup";
import HomeClient from "@/components/HomeClient";
const Footer = dynamic(() => import("@/components/Footer"));
const FooterCTA = dynamic(() => import("@/components/FooterCTA"));
import ShapeGridWrapper from "@/components/ShapeGridWrapper";

import RoleBasedExperienceWrapper from "@/components/RoleBasedExperienceWrapper";
export default async function Home() {
  const cookieStore = await cookies();
  const initialOnboarded = cookieStore.get("a4tool_onboarded")?.value === "true";
  let initialSelections: any[] = [];
  try {
    const saved = cookieStore.get("a4tool_selections")?.value;
    if (saved) initialSelections = JSON.parse(saved);
  } catch (e) { }

  return (
    <div className="relative min-h-screen bg-background text-foreground antialiased selection:bg-blue-600 selection:text-white overflow-x-hidden">
      {/* Schema LD-JSON Markup — server-rendered, zero JS cost */}
      <SEOMarkup />

      {/* SHAPEGRID BACKGROUND — client-only canvas animation */}
      <div className="fixed inset-0 z-0 w-full h-full opacity-50 dark:opacity-80 mix-blend-luminosity dark:mix-blend-normal pointer-events-auto">
        <ShapeGridWrapper
          direction="diagonal"
          speed={0.2}
          squareSize={50}
          borderColor="rgba(59, 130, 246, 0.15)"
          hoverFillColor="rgba(59, 130, 246, 0.25)"
          shape="hexagon"
          hoverTrailAmount={6}
        />
      </div>

      {/* HomeClient handles all onboarding + Navbar + Hero state */}
      <div className="relative z-10 flex flex-col min-h-screen">
        <HomeClient initialOnboarded={initialOnboarded} initialSelections={initialSelections} />

        {/* SECTION 3: ROLE BASED EXPERIENCE — lazy loaded */}
        <RoleBasedExperienceWrapper />

        {/* SECTION: FINAL CTA */}
        <FooterCTA />

        <Footer />
      </div>
    </div>
  );
}
