import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Start Free Trial — A4Tool HRMS",
  description: "Create your free A4Tool HRMS account. Get a same-day sandbox and start automating payroll and compliance.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function SignupLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
