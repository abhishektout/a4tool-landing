import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Common HR & Payroll Challenges in India",
  description:
    "Discover how A4Tool solves India's toughest HR problems — manual payroll errors, PF/ESI compliance gaps, attendance fraud, and Form 16 delays.",
  alternates: { canonical: "/challenges" },
  openGraph: {
    title: "Common HR & Payroll Challenges in India | A4Tool HRMS",
    description:
      "Discover how A4Tool solves India's toughest HR problems — manual payroll errors, compliance gaps, and attendance fraud.",
    url: "https://a4tool.com/challenges",
    type: "website",
  },
};

export default function ChallengesLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
