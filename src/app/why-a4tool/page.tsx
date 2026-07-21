
import WhySwitch from "@/components/WhySwitch";
import CustomerOutcomes from "@/components/CustomerOutcomes";
import FooterCTA from "@/components/FooterCTA";
import Footer from "@/components/Footer";

export default function WhyA4ToolPage() {
  return (
    <div className="relative min-h-screen text-gray-900 dark:text-white antialiased selection:bg-blue-600 selection:text-white">

      <main className="relative">
        <WhySwitch />
        <CustomerOutcomes />
        <FooterCTA />
      </main>
      <Footer />
    </div>
  );
}
