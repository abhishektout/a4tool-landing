import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Login to A4Tool HRMS",
  description: "Sign in to your A4Tool HRMS account to manage payroll, attendance, and compliance.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function LoginLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
