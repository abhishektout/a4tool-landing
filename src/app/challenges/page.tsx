import NavbarWrapper from "@/components/NavbarWrapper";
import Challenges from "@/components/Challenges";
import FooterCTA from "@/components/FooterCTA";
import Footer from "@/components/Footer";

export default function ChallengesPage() {
  return (
    <div className="relative min-h-screen bg-background text-foreground antialiased selection:bg-blue-600 selection:text-white">
      <NavbarWrapper />
      <main className="relative">
        <Challenges activeSelections={[]} />
        <FooterCTA />
      </main>
      <Footer />
    </div>
  );
}
