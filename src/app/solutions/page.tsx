import NavbarWrapper from "@/components/NavbarWrapper";
import Solves from "@/components/Solves";
import IndustrySolutions from "@/components/IndustrySolutions";
import FooterCTA from "@/components/FooterCTA";
import Footer from "@/components/Footer";

export default function SolutionsPage() {
  return (
    <div className="relative min-h-screen bg-background text-foreground antialiased selection:bg-blue-600 selection:text-white">
      <NavbarWrapper />
      <main className="relative">
        <Solves />
        <IndustrySolutions />
        <FooterCTA />
      </main>
      <Footer />
    </div>
  );
}
