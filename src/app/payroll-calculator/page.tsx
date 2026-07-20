import Footer from "@/components/Footer";
import PayrollCalculatorContent from "@/components/PayrollCalculatorContent";
import FooterCTA from "@/components/FooterCTA";

export default function PayrollCalculatorPage() {
  return (
    <div className="relative min-h-screen bg-background text-foreground antialiased selection:bg-blue-600 selection:text-white">
      <main className="relative">
        <PayrollCalculatorContent />
      </main>
      <FooterCTA />
      <Footer />
    </div>
  );
}
