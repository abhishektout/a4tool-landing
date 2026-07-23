import { cookies } from "next/headers";

import ChallengesClient from "@/components/ChallengesClient";
import FooterCTA from "@/components/FooterCTA";
import Footer from "@/components/Footer";
import type { ModuleKey } from "@/components/Onboarding";

export default async function ChallengesPage() {
  const cookieStore = await cookies();
  let selections: ModuleKey[] = [];
  try {
    const saved = cookieStore.get("a4tool_selections")?.value;
    if (saved) selections = JSON.parse(saved);
  } catch { }

  return (
    <div className="relative min-h-screen bg-[#E8F3FC] dark:bg-slate-900/50 text-gray-900 dark:text-white antialiased selection:bg-blue-600 selection:text-white transition-colors duration-250">

      <main className="relative">
        <ChallengesClient initialSelections={selections} />
        <FooterCTA />
      </main>
      <Footer />
    </div>
  );
}
