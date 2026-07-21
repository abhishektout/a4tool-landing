import Footer from "@/components/Footer";
import PayrollCalculatorContent from "@/components/PayrollCalculatorContent";
import FooterCTA from "@/components/FooterCTA";

export default function PayrollCalculatorPage() {
  return (
    <div className="relative min-h-screen bg-[#E8F3FC] dark:bg-slate-900/50 text-gray-900 dark:text-white antialiased selection:bg-blue-600 selection:text-white transition-colors duration-250">
      <main className="relative">
        <PayrollCalculatorContent />
      </main>
      <FooterCTA />
      <Footer />
    </div>
  );
}
