import NavbarWrapper from "@/components/NavbarWrapper";
import WhySwitch from "@/components/WhySwitch";
import CustomerOutcomes from "@/components/CustomerOutcomes";
import FooterCTA from "@/components/FooterCTA";
import Footer from "@/components/Footer";

export default function WhyA4ToolPage() {
  return (
    <div className="relative min-h-screen bg-background text-foreground antialiased selection:bg-blue-600 selection:text-white">
      <NavbarWrapper />
      <main className="relative">
        <WhySwitch />
        <CustomerOutcomes />
        <FooterCTA />
      </main>
      <Footer />
    </div>
  );
}
