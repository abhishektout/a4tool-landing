import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Organisation Chart | A4Tool HRMS",
  description: "View and manage your organisation chart in A4Tool HRMS.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function OrgChartLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
