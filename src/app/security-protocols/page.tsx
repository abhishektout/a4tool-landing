import Footer from "@/components/Footer";
import {
  Lock,
  Info,
  Server,
  Key,
  UserCheck,
  Fingerprint,
  FileCheck,
  ShieldAlert,
  Quote,
  Mail,
} from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Security Protocols",
  description: "Enterprise-grade security architecture, compliance, and data protection protocols for A4Tool HRMS.",
};

const securitySections = [
  {
    title: "1. Infrastructure Security",
    icon: Server,
    content: "A4Tool is hosted on Tier-4, highly available data centers located entirely within India, ensuring strict data sovereignty. Our infrastructure is protected by advanced DDoS mitigation, Web Application Firewalls (WAF), and continuous automated network monitoring."
  },
  {
    title: "2. Military-Grade Encryption",
    icon: Key,
    content: "All data, including sensitive human capital information, financial logs, and payroll records, is encrypted at rest using AES-256 standard and in transit via TLS 1.3 cryptographic protocols. Database backups are encrypted and stored in geographically isolated secure vaults."
  },
  {
    title: "3. Identity & Access Management",
    icon: UserCheck,
    content: "We enforce stringent access controls utilizing robust Role-Based Access Control (RBAC) mechanisms. Multi-Factor Authentication (MFA) is mandatory for all administrative and payroll-access accounts. We also support seamless enterprise SSO integrations via SAML 2.0."
  },
  {
    title: "4. Biometric Data Protection",
    icon: Fingerprint,
    content: "Hardware-level biometric templates (fingerprint/facial) are never stored as raw images on our servers. They are instantly converted into mathematical hashes using irreversible cryptographic algorithms, ensuring that biometric identities cannot be reverse-engineered."
  },
  {
    title: "5. Audits & Compliance",
    icon: FileCheck,
    content: "Our platform architecture is designed to strictly comply with ISO-27001 and SOC2 Type II standards. We undergo rigorous independent third-party penetration testing and vulnerability assessments on a bi-annual basis to proactively identify and eliminate security vectors."
  },
  {
    title: "6. Incident Response Operations",
    icon: ShieldAlert,
    content: "In the highly unlikely event of a security anomaly, A4Tool maintains a rapid-response incident management protocol. Our dedicated Security Operations Center (SOC) operates 24/7/365 to detect, isolate, and neutralize digital threats instantaneously."
  }
];

export default function SecurityProtocolsPage() {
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
              <Lock className="w-4 h-4" />
              <span>Trust & Architecture</span>
            </div>
            
            <div className="relative mb-6">
              <h1 className="relative z-10 text-4xl md:text-5xl font-extrabold tracking-tight text-gray-900 dark:text-white">
                Security Protocols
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
                Your enterprise data is protected by military-grade encryption, zero-trust architecture, and 24/7 proactive threat monitoring.
              </p>
            </div>

            <div className="space-y-10">
              {securitySections.map((section, index) => {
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
                <h3 className="text-lg font-bold text-gray-900 dark:text-white">Vulnerability Disclosure</h3>
              </div>
              <div className="pl-[52px]">
                <p className="text-gray-600 dark:text-slate-400">
                  If you believe you have discovered a security vulnerability in our platform, please report it immediately to our security engineering team at{" "}
                  <a href="mailto:security@throughouttechnologies.com" className="text-[#0A66C2] dark:text-blue-400 font-semibold hover:underline">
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
