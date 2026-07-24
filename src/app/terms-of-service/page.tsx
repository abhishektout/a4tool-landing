import Footer from "@/components/Footer";
import {
  Shield,
  Info,
  Handshake,
  LayoutDashboard,
  ShieldCheck,
  Scale,
  CreditCard,
  AlertTriangle,
  Quote,
  Mail,
} from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Terms and conditions for using the A4Tool HRMS platform.",
};

const termsSections = [
  {
    title: "1. Acceptance of Terms",
    icon: Handshake,
    content: "By accessing or using the A4Tool HRMS platform, you agree to be bound by these Terms of Service. If you do not agree to all the terms and conditions, you may not access the platform or use any of our services."
  },
  {
    title: "2. Description of Service",
    icon: LayoutDashboard,
    content: "A4Tool provides a unified Human Resource Management System (HRMS) including, but not limited to, payroll processing, biometric attendance tracking, EPF/ESIC statutory compliance, Form 16 generation, and IT asset registries. The service is subject to modification or enhancement without prior notice."
  },
  {
    title: "3. User Data and Privacy",
    icon: ShieldCheck,
    content: "We take data privacy seriously. As a processor of your human capital data, we adhere to SOC2 Type II and ISO 27001 standards. You retain all rights to your data. By using A4Tool, you grant us permission to process this data strictly for the purpose of providing our services as detailed in our Privacy Policy."
  },
  {
    title: "4. Compliance with Indian Labour Laws",
    icon: Scale,
    content: "While A4Tool provides tools to automate calculations for TDS, EPF, ESIC, and other statutory requirements, the final responsibility for compliance, accurate filings, and adherence to Indian Labour Laws rests solely with your organization."
  },
  {
    title: "5. Subscription and Billing",
    icon: CreditCard,
    content: "Services are billed on a subscription basis. Payment obligations are non-cancelable, and fees paid are non-refundable. We reserve the right to suspend access to the platform if your account falls into arrears."
  },
  {
    title: "6. Limitation of Liability",
    icon: AlertTriangle,
    content: "In no event shall A4Tool Technologies be liable for any indirect, incidental, special, consequential or punitive damages, including without limitation, loss of profits, data, use, goodwill, or other intangible losses, resulting from your access to or use of or inability to access or use the services."
  }
];

export default function TermsOfServicePage() {
  const lastUpdated = "July 22, 2026";

  return (
    <div className="relative min-h-screen bg-background antialiased selection:bg-blue-500/30 selection:text-blue-900 dark:selection:text-blue-100">
      <main className="relative pt-24 pb-20 lg:pt-32 lg:pb-28 overflow-hidden">

        {/* Background Accents */}
        <div className="absolute top-0 inset-x-0 h-64 bg-gradient-to-b from-blue-100/50 dark:from-blue-900/20 to-transparent pointer-events-none" />

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

          {/* Header */}
          <div className="mb-12 md:mb-16 flex flex-col items-center text-center">
            <div className="flex w-fit items-center justify-center gap-2 px-3 py-1.5 rounded-full bg-blue-50 dark:bg-blue-500/10 border border-blue-100 dark:border-blue-500/20 text-[#0A66C2] dark:text-blue-400 text-xs font-bold tracking-widest uppercase mb-6 shadow-sm">
              <Shield className="w-4 h-4" />
              <span>Legal Documentation</span>
            </div>

            <div className="relative mb-6">
              <h1 className="relative z-10 text-4xl md:text-5xl font-extrabold tracking-tight text-gray-900 dark:text-white">
                Terms of Service
              </h1>
            </div>

            <p className="text-gray-600 dark:text-slate-400 text-lg flex items-center justify-center gap-2">
              <Info className="w-5 h-5 text-orange-400 dark:text-orange-500" />
              Effective Date: {lastUpdated}
            </p>
          </div>

          {/* Content Card */}
          <div className="bg-white dark:bg-slate-800 rounded-[2rem] p-8 md:p-12 shadow-xl border border-gray-100 dark:border-slate-700">

            {/* Orange Accent Callout */}
            <div className="flex items-center gap-4 border-l-2 border-orange-400 dark:border-orange-500 pl-4 py-3 mb-10 bg-orange-50/50 dark:bg-orange-500/5 rounded-r-xl">
              <Quote className="w-8 h-8 text-orange-300 dark:text-orange-500/50 shrink-0" />
              <p className="text-orange-600 dark:text-orange-400 font-medium italic text-base md:text-lg leading-snug">
                Please read these terms carefully before accessing or using our platform.
              </p>
            </div>

            <div className="space-y-10">
              {termsSections.map((section, index) => {
                const Icon = section.icon;
                return (
                  <div key={index} className="group">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="p-2 rounded-lg bg-blue-50 dark:bg-blue-500/10 text-[#0A66C2] dark:text-blue-400 group-hover:scale-110 transition-transform">
                        <Icon className="w-5 h-5" />
                      </div>
                      <h2 className="text-xl md:text-2xl font-bold text-gray-900 dark:text-white">
                        {section.title}
                      </h2>
                    </div>
                    <div className="pl-[52px]">
                      <p className="text-base text-gray-600 dark:text-slate-400 leading-relaxed">
                        {section.content}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Contact Footer inside Card */}
            <div className="mt-12 pt-10 border-t border-gray-100 dark:border-slate-700">
              <div className="flex items-center gap-3 mb-3">
                <div className="p-2 rounded-lg bg-blue-50 dark:bg-blue-500/10 text-[#0A66C2] dark:text-blue-400">
                  <Mail className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white">Contact Us</h3>
              </div>
              <div className="pl-[52px]">
                <p className="text-gray-600 dark:text-slate-400">
                  If you have any questions about these Terms, please contact our legal team at{" "}
                  <a href="mailto:legal@throughouttechnologies.com" className="text-[#0A66C2] dark:text-blue-400 font-semibold hover:underline">
                    hr@throughouttechnologies.com
                  </a>
                </p>
              </div>
            </div>
          </div>

        </div>
      </main>

      <Footer />
    </div>
  );
}
