import { cookies } from "next/headers";
import NavbarWrapper from "@/components/NavbarWrapper";
import Challenges from "@/components/Challenges";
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
    <div className="relative min-h-screen bg-background text-foreground antialiased selection:bg-blue-600 selection:text-white">
      <NavbarWrapper />
      <main className="relative">
        <Challenges activeSelections={selections} />
        <FooterCTA />
      </main>
      <Footer />
    </div>
  );
}
