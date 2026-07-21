
import Pricing from "@/components/Pricing";
import FaqAccordion from "@/components/FAQ";
import FooterCTA from "@/components/FooterCTA";
import Footer from "@/components/Footer";

export default function PricingPage() {
  return (
    <div className="relative min-h-screen bg-[#E8F3FC] dark:bg-slate-900/50 text-gray-900 dark:text-white antialiased selection:bg-blue-600 selection:text-white transition-colors duration-250">

      <main className="relative">
        <Pricing />
        <FaqAccordion />
        <FooterCTA />
      </main>
      <Footer />
    </div>
  );
}
