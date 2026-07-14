import NavbarWrapper from "@/components/NavbarWrapper";
import ProductShowcase from "@/components/ProductShowcase";
import WorkforceLifecycle from "@/components/WorkforceLifecycle";
import FooterCTA from "@/components/FooterCTA";
import Footer from "@/components/Footer";

export default function PlatformPage() {
  return (
    <div className="relative min-h-screen bg-background text-foreground antialiased selection:bg-blue-600 selection:text-white">
      <NavbarWrapper />
      <main className="relative">
        <ProductShowcase />
        <WorkforceLifecycle />
        <FooterCTA />
      </main>
      <Footer />
    </div>
  );
}
