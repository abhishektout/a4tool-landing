import type { Metadata } from "next";
import { cookies } from "next/headers";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ScrollProgress } from "@/components/ui/scroll-progress";
import NavbarWrapper from "@/components/NavbarWrapper";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const BASE_URL = "https://a4tool.com";

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: "A4Tool HRMS — Payroll, Attendance & Compliance Software India",
    template: "%s | A4Tool HRMS",
  },
  description:
    "A4Tool is an enterprise-grade HRMS for Indian businesses. Automate 100% compliant payroll, biometric attendance, PF/ESI filings, Form 16, and IT assets from one platform.",
  keywords: [
    "HRMS Software India",
    "Payroll Software India",
    "Payroll Calculator India",
    "Attendance Management System",
    "Employee Management Software",
    "Compliance Management Software",
    "HR Software for SMEs India",
    "Workforce Management Platform",
    "PF ESI payroll software India",
    "biometric attendance integration",
    "Form 16 generation software",
    "salary slip generator India",
    "leave management system India",
    "statutory compliance software India",
  ],
  authors: [{ name: "A4Tool Technologies", url: BASE_URL }],
  creator: "A4Tool Technologies",
  publisher: "A4Tool Technologies",
  applicationName: "A4Tool HRMS",
  referrer: "origin-when-cross-origin",
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title: "A4Tool HRMS — Payroll, Attendance & Compliance for Indian Enterprises",
    description:
      "Automate 100% compliant Indian payroll, biometric attendance, PF/ESI filings, Form 16 and IT assets from one platform. Trusted by 2,000+ Indian organisations.",
    url: BASE_URL,
    siteName: "A4Tool HRMS",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "A4Tool HRMS — Unified Workforce Management for India",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "A4Tool HRMS — Payroll & Compliance Software India",
    description:
      "Automate compliant Indian payroll, attendance, PF/ESI and Form 16 from one platform. Trusted by 2,000+ organisations.",
    creator: "@a4tool",
    images: ["/og-image.png"],
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const cookieStore = await cookies();
  const initialOnboarded = cookieStore.get("a4tool_onboarded")?.value === "true";

  return (
    <html
      lang="en-IN"
      className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var theme = localStorage.getItem('a4tool_theme');
                  if (theme === 'dark' || (!theme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
                    document.documentElement.classList.add('dark');
                  } else {
                    document.documentElement.classList.remove('dark');
                  }
                } catch (_) {}
              })()
            `,
          }}
        />
      </head>
      <body className="flex flex-col bg-background text-foreground transition-colors duration-250" suppressHydrationWarning>
        <ScrollProgress className="top-0" />
        <NavbarWrapper hideInitial={!initialOnboarded} />
        {children}
      </body>
    </html>
  );
}
