import type { Metadata } from "next";
import { cookies } from "next/headers";
import Link from "next/link";

import ProductShowcase from "@/components/ProductShowcase";
import WorkforceLifecycle from "@/components/WorkforceLifecycle";
import FooterCTA from "@/components/FooterCTA";
import Footer from "@/components/Footer";
import { Layers, Zap, ShieldCheck, ArrowRight } from "lucide-react";
import type { ModuleKey } from "@/components/Onboarding";
import Features from "@/components/Features";

/**
 * Maps onboarding ModuleKey → ProductShowcase tab ID.
 * 'experience' maps to 'recruitment' (closest lifecycle match),
 * 'complete' defaults to 'payroll'.
 */
const SELECTION_TO_TAB: Partial<Record<ModuleKey, string>> = {
  payroll: "payroll",
  attendance: "attendance",
  recruitment: "recruitment",
  performance: "performance",
  assets: "assets",
  experience: "recruitment",
};

export const metadata: Metadata = {
  title: "Platform — A4Tool HRMS",
  description:
    "Explore the full A4Tool platform: payroll, attendance, performance, recruitment, assets, billing, offboarding, and compliance — all in one unified HRMS.",
};

const highlights = [
  { icon: Layers, label: "8 Unified Modules", desc: "End-to-end employee lifecycle" },
  { icon: Zap, label: "1-Click Automation", desc: "Payroll, PF, ESIC, TDS" },
  { icon: ShieldCheck, label: "100% Compliant", desc: "Wage Code 2020 ready" },
];

export default async function PlatformPage() {
  const cookieStore = await cookies();
  let initialTab = "payroll";

  try {
    const saved = cookieStore.get("a4tool_selections")?.value;
    if (saved) {
      const selections: ModuleKey[] = JSON.parse(saved);
      const primary = selections.find((s) => s in SELECTION_TO_TAB);
      if (primary) {
        initialTab = SELECTION_TO_TAB[primary] ?? "payroll";
      }
    }
  } catch { }

  return (
    <div className="relative min-h-screen bg-background text-foreground antialiased selection:bg-blue-600 selection:text-white">


      {/* ── Page Hero ── */}
      <section className="relative pt-10 pb-12 md:pt-16 md:pb-16 overflow-hidden">
        {/* Background gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background/90 to-background pointer-events-none z-0" />
        <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent z-0" />
        
        {/* Theme-aware ambient glowing blobs */}
        <div className="absolute top-[-10%] left-1/2 -translate-x-1/2 w-[80%] max-w-4xl h-[300px] bg-primary/15 dark:bg-primary/20 blur-[100px] rounded-[100%] pointer-events-none z-0" />
        <div className="absolute -top-20 -right-20 w-80 h-80 bg-blue-400/15 dark:bg-blue-500/15 blur-[80px] rounded-full pointer-events-none z-0" />
        <div className="absolute top-20 -left-20 w-80 h-80 bg-indigo-500/10 dark:bg-indigo-500/15 blur-[80px] rounded-full pointer-events-none z-0" />

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          {/* Pill badge */}
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold mb-6 uppercase tracking-widest">
            <Layers className="w-3.5 h-3.5" />
            The A4Tool Platform
          </span>

          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-foreground leading-tight mb-6">
            One Platform.{" "}
            <span className="text-primary">Every HR Process.</span>
          </h1>

          <p className="text-lg md:text-xl text-text-muted max-w-3xl mx-auto leading-relaxed mb-10">
            From the first offer letter to the final settlement — A4Tool covers the entire employee lifecycle in a single, deeply integrated system. Built for Indian compliance from the ground up.
          </p>

          {/* Highlight pills */}
          <div className="flex flex-wrap justify-center gap-4 mb-10">
            {highlights.map(({ icon: Icon, label, desc }) => (
              <div
                key={label}
                className="flex items-center gap-3 px-5 py-3 rounded-xl border border-border-muted bg-card shadow-sm w-[260px] sm:w-auto"
              >
                <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                  <Icon className="w-4.5 h-4.5 text-primary" />
                </div>
                <div className="text-left">
                  <div className="text-sm font-bold text-foreground leading-tight">{label}</div>
                  <div className="text-[11px] text-text-muted">{desc}</div>
                </div>
              </div>
            ))}
          </div>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#showcase"
              className="flex items-center gap-2 px-8 py-4 rounded-xl bg-primary text-white font-bold text-base hover:bg-primary-hover transition-all shadow-lg shadow-primary/25 hover:-translate-y-0.5 active:scale-95"
            >
              Explore All Modules
              <ArrowRight className="w-5 h-5" />
            </a>
            <Link
              href="/pricing"
              className="flex items-center gap-2 px-8 py-4 rounded-xl border-2 border-border-muted text-foreground font-bold text-base hover:border-primary/40 hover:text-primary transition-all active:scale-95"
            >
              View Pricing
            </Link>
          </div>
        </div>
      </section>

      <main className="relative">
        <ProductShowcase initialTab={initialTab} />
        <Features />
        <WorkforceLifecycle />
        <FooterCTA />
      </main>

      <Footer />
    </div>
  );
}
