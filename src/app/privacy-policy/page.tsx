import Footer from "@/components/Footer";
import {
  ShieldCheck,
  Info,
  DatabaseZap,
  UserCheck,
  Lock,
  Handshake,
  SlidersHorizontal,
  Bell,
  Quote,
  Mail,
} from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy policy and data handling practices for the A4Tool HRMS platform.",
};

const privacySections = [
  {
    title: "1. Information We Collect",
    icon: DatabaseZap,
    content: "A4Tool collects two types of information: Personal Data (such as names, contact details, PAN/Aadhaar numbers, and biometric logs required for payroll and HR operations) and Usage Data (such as IP addresses and platform interaction metrics) necessary to optimize system performance."
  },
  {
    title: "2. How We Use Your Information",
    icon: UserCheck,
    content: "Your data is strictly utilized to deliver HRMS services, including processing payroll, managing leave and attendance, generating statutory compliance reports (EPF/ESIC/TDS), and providing customer support. We do not sell your personal data to third parties."
  },
  {
    title: "3. Data Security & Storage",
    icon: Lock,
    content: "We implement military-grade encryption for data at rest and in transit. As an ISO 27001 and SOC2 Type II compliant platform, your information is stored in secure, geographically redundant data centers within India to comply with local data sovereignty requirements."
  },
  {
    title: "4. Third-Party Disclosures",
    icon: Handshake,
    content: "We may share necessary data with trusted third-party service providers (such as banking partners for payroll disbursement or government portals for statutory filings) strictly under confidentiality agreements and solely for the purpose of fulfilling our service obligations to you."
  },
  {
    title: "5. Your Rights & Controls",
    icon: SlidersHorizontal,
    content: "Depending on your jurisdiction, you have the right to access, correct, port, or request the deletion of your personal data. Platform administrators can manage employee data access levels through our robust Role-Based Access Control (RBAC) system."
  },
  {
    title: "6. Updates to This Policy",
    icon: Bell,
    content: "A4Tool reserves the right to update this Privacy Policy to reflect changes in legal requirements or our operational practices. We will notify platform administrators of any material changes via email or an in-platform alert prior to the changes taking effect."
  }
];

export default function PrivacyPolicyPage() {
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
              <ShieldCheck className="w-4 h-4" />
              <span>Legal Documentation</span>
            </div>

            <div className="relative">
              <h1 className="relative text-4xl md:text-5xl font-extrabold tracking-tight text-gray-900 dark:text-white mb-6">
                Privacy Policy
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
                Your privacy is our architectural foundation. We protect your human capital data with enterprise-grade security.
              </p>
            </div>

            <div className="space-y-10">
              {privacySections.map((section, index) => {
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
                <h3 className="text-lg font-bold text-gray-900 dark:text-white">Privacy Inquiries</h3>
              </div>
              <div className="pl-[52px]">
                <p className="text-gray-600 dark:text-slate-400">
                  If you have any questions or concerns regarding this Privacy Policy or your data, please contact our Data Protection Officer at{" "}
                  <a href="mailto:privacy@throughouttechnologies.com" className="text-[#0A66C2] dark:text-blue-400 font-semibold hover:underline">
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
