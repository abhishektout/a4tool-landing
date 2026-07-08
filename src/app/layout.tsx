import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ScrollProgress } from "@/components/ui/scroll-progress";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "A4Tool HRMS - Unified Payroll, Attendance & Compliance Software India",
  description: "A4Tool is an enterprise-grade workforce management platform & HRMS software for Indian businesses. Automate 100% compliant Indian payroll, biometric attendance, tax proof validation, and IT assets in a single database.",
  keywords: [
    "HRMS Software India",
    "Payroll Software India",
    "Payroll Calculator",
    "Attendance Management System",
    "Employee Management Software",
    "Compliance Management Software",
    "HR Software for SMEs",
    "Workforce Management Platform"
  ],
  authors: [{ name: "A4Tool Technologies" }],
  openGraph: {
    title: "A4Tool HRMS - Unified Payroll & Compliance for Indian Enterprises",
    description: "Automate 100% compliant Indian payroll, biometric attendance, tax proof validation, and IT assets in a single database.",
    type: "website"
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} antialiased`}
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
        {children}
      </body>
    </html>
  );
}
