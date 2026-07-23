import { cookies } from "next/headers";
import dynamic from "next/dynamic";
import SEOMarkup from "@/components/SEOMarkup";
import HomeClient from "@/components/HomeClient";
import A4toolAppearance from "@/components/A4toolAppearance";
const Footer = dynamic(() => import("@/components/Footer"));
const FooterCTA = dynamic(() => import("@/components/FooterCTA"));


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
    <div className="relative min-h-screen bg-[#E8F3FC] dark:bg-slate-900/50 text-gray-900 dark:text-white antialiased selection:bg-blue-600 selection:text-white overflow-x-hidden transition-colors duration-250">
      {/* Schema LD-JSON Markup — server-rendered, zero JS cost */}
      <SEOMarkup />

      {/* Initial Splash Screen overlay */}
      <A4toolAppearance fillDelay={400} fillDuration={1500} />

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
