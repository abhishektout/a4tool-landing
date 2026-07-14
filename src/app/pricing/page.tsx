import NavbarWrapper from "@/components/NavbarWrapper";
import Pricing from "@/components/Pricing";
import FooterCTA from "@/components/FooterCTA";
import Footer from "@/components/Footer";

export default function PricingPage() {
  return (
    <div className="relative min-h-screen bg-background text-foreground antialiased selection:bg-blue-600 selection:text-white">
      <NavbarWrapper />
      <main className="relative">
        <Pricing />
        <FooterCTA />
      </main>
      <Footer />
    </div>
  );
}
