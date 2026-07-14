import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "A4Tool Platform Features — Payroll, Biometric & Compliance",
  description:
    "Explore A4Tool's enterprise HR platform: one-click payroll processing, biometric attendance integration, Form 16 automation, PF/ESI filings, and IT asset tracking.",
  alternates: { canonical: "/platform" },
  openGraph: {
    title: "A4Tool Platform Features — Payroll, Biometric & Compliance",
    description:
      "One-click payroll, biometric attendance, Form 16 automation, PF/ESI filings, and IT asset tracking in one unified platform.",
    url: "https://a4tool.com/platform",
    type: "website",
  },
};

export default function PlatformLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
