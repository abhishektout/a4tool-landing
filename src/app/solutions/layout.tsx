import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "HR Solutions for Indian Industries — Manufacturing, IT, Retail & More",
  description:
    "Industry-specific HRMS solutions built for Indian statutory compliance. A4Tool serves Manufacturing, IT, Retail, Healthcare, Hospitality and more.",
  alternates: { canonical: "/solutions" },
  openGraph: {
    title: "HR Solutions for Indian Industries | A4Tool HRMS",
    description:
      "Industry-specific HRMS for Manufacturing, IT, Retail, Healthcare & more — built for Indian statutory compliance.",
    url: "https://a4tool.com/solutions",
    type: "website",
  },
};

export default function SolutionsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
