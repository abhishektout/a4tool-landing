import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Free Indian Payroll Calculator 2025 — CTC to In-Hand Salary",
  description:
    "Calculate CTC to in-hand salary, PF, ESI deductions, and income tax (Old & New regime) instantly with A4Tool's free Indian payroll calculator.",
  alternates: { canonical: "/payroll-calculator" },
  openGraph: {
    title: "Free Indian Payroll Calculator 2025 — CTC to Take-Home | A4Tool",
    description:
      "Calculate CTC to in-hand salary, PF, ESI, and income tax instantly. Supports Old and New tax regime.",
    url: "https://a4tool.com/payroll-calculator",
    type: "website",
  },
};

export default function PayrollCalculatorLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
