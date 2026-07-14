import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "HRMS Pricing Plans India — Starting ₹49/Employee/Month",
  description:
    "Transparent, per-employee pricing for Indian businesses. A4Tool HRMS starts at ₹49/employee/month with full payroll, PF/ESI compliance, attendance & more.",
  alternates: { canonical: "/pricing" },
  openGraph: {
    title: "HRMS Pricing Plans India — Starting ₹49/Employee/Month | A4Tool",
    description:
      "Transparent per-employee pricing for Indian businesses. Full payroll, compliance, and attendance from ₹49/employee/month.",
    url: "https://a4tool.com/pricing",
    type: "website",
  },
};

export default function PricingLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
