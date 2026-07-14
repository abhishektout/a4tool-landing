import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Why Choose A4Tool HRMS? Benefits, ROI & Customer Outcomes",
  description:
    "See how 2,000+ Indian companies improved payroll accuracy, eliminated compliance penalties, and cut HR overhead by 60% with A4Tool HRMS.",
  alternates: { canonical: "/why-a4tool" },
  openGraph: {
    title: "Why Choose A4Tool HRMS? Benefits, ROI & Customer Outcomes",
    description:
      "See how 2,000+ Indian companies improved payroll accuracy and cut HR overhead by 60% with A4Tool HRMS.",
    url: "https://a4tool.com/why-a4tool",
    type: "website",
  },
};

export default function WhyA4ToolLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
