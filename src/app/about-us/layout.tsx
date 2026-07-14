import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About A4Tool — HRMS Built for India",
  description:
    "Learn about A4Tool Technologies — our mission to simplify workforce management for Indian enterprises with compliant, integrated HRMS software.",
  alternates: { canonical: "/about-us" },
  openGraph: {
    title: "About A4Tool — HRMS Built for India",
    description:
      "Learn about A4Tool Technologies — our mission to simplify workforce management for Indian enterprises.",
    url: "https://a4tool.com/about-us",
    type: "website",
  },
};

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
