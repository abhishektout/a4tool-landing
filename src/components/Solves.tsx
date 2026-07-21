"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import {
  XCircle,
  CheckCircle2,
  ChevronRight,
  FileSpreadsheet,
  Clock,
  UserCheck,
  Laptop,
  ArrowRight,
  ShieldCheck,
  User
} from "lucide-react";

interface SolvePair {
  id: string;
  title: string;
  problemTitle: string;
  problemDesc: string;
  solutionTitle: string;
  solutionDesc: string;
  outcomeMetric: string;
  outcomeLabel: string;
  icon: any;
  uiMockup: () => React.JSX.Element;
}

const SOLUTIONS: SolvePair[] = [
  {
    id: "payroll-engine",
    title: "Smart Payroll Engine",
    problemTitle: "Payroll confusion",
    problemDesc: "Manual Excel runs & legacy portal submissions lead to high human errors and compliance mismatches.",
    solutionTitle: "Smart Payroll Engine",
    solutionDesc: "Automatically restructure salaries to align with new codes. Balance PF, Gratuity, and Take-home with one click.",
    outcomeMetric: "1-Click",
    outcomeLabel: "Salary restructuring and balancing",
    icon: FileSpreadsheet,
    uiMockup: () => (
      <div className="space-y-4">
        <div className="flex items-center justify-between border-b border-border-muted pb-3">
          <div>
            <span className="text-[10px] font-bold text-text-muted uppercase">Process Run ID</span>
            <div className="text-xs font-bold text-foreground">RUN_PR_2026_JUN</div>
          </div>
          <span className="px-2 py-0.5 bg-emerald-500/10 text-emerald-500 border border-emerald-500/25 rounded-full text-[10px] font-bold flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span> Successful
          </span>
        </div>
        <div className="space-y-2">
          <div className="flex justify-between text-xs">
            <span className="text-text-muted">Gross Salaries Disbursed</span>
            <span className="font-bold text-foreground">₹42,85,900.00</span>
          </div>
          <div className="flex justify-between text-xs">
            <span className="text-text-muted">Total Statutory EPF</span>
            <span className="font-bold text-foreground">₹2,42,800.00</span>
          </div>
        </div>
      </div>
    )
  },
  {
    id: "tds-system",
    title: "Automated TDS System",
    problemTitle: "Wrong TDS deductions",
    problemDesc: "Incorrect monthly deductions and the chaos of switching between old vs new tax regimes.",
    solutionTitle: "Automated TDS System",
    solutionDesc: "Accurate tax calculation for both old and new regime. Employees get correct deductions every time.",
    outcomeMetric: "100%",
    outcomeLabel: "Accurate tax deductions",
    icon: CheckCircle2,
    uiMockup: () => (
      <div className="space-y-4">
        <div className="flex items-center justify-between border-b border-border-muted pb-3">
          <div>
            <span className="text-[10px] font-bold text-text-muted uppercase">Tax Declaration Status</span>
            <div className="text-xs font-bold text-foreground">Active Regime: NEW</div>
          </div>
        </div>
        <div className="space-y-2">
          <div className="flex justify-between text-xs">
            <span className="text-text-muted">Estimated Tax Liability</span>
            <span className="font-bold text-foreground">₹1,18,000.00</span>
          </div>
        </div>
      </div>
    )
  },
  {
    id: "compliance-cal",
    title: "Compliance Calendar",
    problemTitle: "Missed compliance deadlines",
    problemDesc: "PF, ESI, PT, LWF - too many deadlines across too many states.",
    solutionTitle: "Compliance Calendar",
    solutionDesc: "Never miss a deadline. Automated reminders for PF, ESI, PT, LWF across all states.",
    outcomeMetric: "0",
    outcomeLabel: "Missed deadlines",
    icon: Clock,
    uiMockup: () => (
      <div className="space-y-4">
        <div className="flex items-center justify-between border-b border-border-muted pb-3">
          <div>
            <span className="text-[10px] font-bold text-text-muted uppercase">Upcoming Deadlines</span>
          </div>
        </div>
        <div className="space-y-2">
          <div className="flex items-center justify-between p-2 rounded bg-background border border-border-muted text-xs">
            <span className="font-bold text-foreground">PF Filing (May)</span>
            <span className="text-emerald-500 font-bold">15 Jun</span>
          </div>
        </div>
      </div>
    )
  },
  {
    id: "audit-docs",
    title: "Audit-Ready Document Storage",
    problemTitle: "Audit stress",
    problemDesc: "Missing documents, scattered records, and last-minute panic during audits.",
    solutionTitle: "Audit-Ready Document Storage",
    solutionDesc: "Centralized, structured document storage. Produce any record for any audit in seconds, not days.",
    outcomeMetric: "Seconds",
    outcomeLabel: "To produce audit records",
    icon: ShieldCheck,
    uiMockup: () => (
      <div className="space-y-4">
        <div className="flex items-center justify-between border-b border-border-muted pb-3">
          <div>
            <span className="text-[10px] font-bold text-text-muted uppercase">Document Vault</span>
          </div>
        </div>
        <div className="space-y-2">
          <div className="flex items-center justify-between p-2 rounded bg-background border border-border-muted text-xs">
            <span className="font-bold text-foreground">Q1 Compliance Audit Reports</span>
            <span className="text-emerald-500 font-bold">Ready</span>
          </div>
        </div>
      </div>
    )
  },
  {
    id: "asset-tracking",
    title: "Asset Tracking",
    problemTitle: "Asset mismanagement",
    problemDesc: "Laptops, phones, and equipment aren't tracked. Assets go missing at exit.",
    solutionTitle: "Asset Tracking",
    solutionDesc: "Assign, track, and recover assets easily. Complete lifecycle management.",
    outcomeMetric: "100%",
    outcomeLabel: "Visibility of assets",
    icon: Laptop,
    uiMockup: () => (
      <div className="space-y-4">
        <div className="flex items-center justify-between border-b border-border-muted pb-3">
          <div>
            <span className="text-[10px] font-bold text-text-muted uppercase">Hardware Ledger</span>
          </div>
        </div>
        <div className="space-y-2">
          <div className="flex items-center justify-between p-2 rounded bg-background border border-border-muted text-xs">
            <span className="font-bold text-foreground">MacBook Pro (SL-MCB-0284)</span>
            <span className="text-emerald-500 font-bold">Assigned</span>
          </div>
        </div>
      </div>
    )
  },
  {
    id: "auto-fnf",
    title: "Automated FNF",
    problemTitle: "FNF errors",
    problemDesc: "Incorrect FNF calculations and delays in exit settlements lead to legal disputes.",
    solutionTitle: "Automated FNF",
    solutionDesc: "Error-free full and final settlements. Asset recovery tracking integrated directly into the exit workflow.",
    outcomeMetric: "0",
    outcomeLabel: "FNF calculation errors",
    icon: UserCheck,
    uiMockup: () => (
      <div className="space-y-4">
        <div className="flex items-center justify-between border-b border-border-muted pb-3">
          <div>
            <span className="text-[10px] font-bold text-text-muted uppercase">Offboarding</span>
          </div>
        </div>
        <div className="space-y-2">
          <div className="flex items-center justify-between p-2 rounded bg-background border border-border-muted text-xs">
            <span className="font-bold text-foreground">FNF Settlement (Neeta Rao)</span>
            <span className="text-emerald-500 font-bold">Processed</span>
          </div>
        </div>
      </div>
    )
  }
];

export default function Solves({ initialIndex = 0 }: { initialIndex?: number }) {
  const [activeIdx, setActiveIdx] = useState(Math.min(initialIndex, SOLUTIONS.length - 1));
  const activeSolve = SOLUTIONS[activeIdx];
  const ActiveUi = activeSolve.uiMockup;

  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-80px" });

  return (
    <section id="solutions" className="py-16 md:py-24 bg-[#E8F3FC] dark:bg-slate-900/50 overflow-hidden transition-colors duration-250">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" ref={sectionRef}>

        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-bold text-[#0A66C2] dark:text-blue-400 uppercase tracking-widest bg-blue-50 dark:bg-blue-500/10 border border-blue-100 dark:border-blue-500/20 px-3 py-1 rounded-full">
            The A4Tool Blueprint
          </span>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-gray-900 dark:text-white mt-4 mb-4">
            Unified Systems Solve Legacy Fragmented Problems.
          </h2>
          <p className="text-base text-gray-600 dark:text-slate-400">
            Instead of stitching together payroll tools, biometric tracking, asset folders, and ATS platforms, A4Tool operates on a single database. When information changes, it cascades everywhere instantly.
          </p>
        </div>

        {/* Top Horizontal Tabs (Grid on mobile, flex on desktop) */}
        <div className="flex justify-center mb-10 w-full px-2 md:px-4">
          <div className="grid grid-cols-2 sm:grid-cols-3 md:flex md:flex-wrap md:justify-center items-stretch md:items-center gap-2 md:gap-1.5 bg-white dark:bg-slate-800 rounded-2xl md:rounded-full p-2 md:p-1.5 shadow-sm border border-gray-100 dark:border-slate-700 w-full md:w-auto">
            {SOLUTIONS.map((solve, idx) => {
              const isActive = idx === activeIdx;
              const Icon = solve.icon;
              return (
                <button
                  key={solve.id}
                  onClick={() => setActiveIdx(idx)}
                  className={`flex items-center justify-center gap-1.5 px-2 py-2 lg:px-4 lg:py-2.5 rounded-xl md:rounded-full text-[11px] lg:text-[13px] font-semibold transition-all w-full md:w-auto md:whitespace-nowrap text-center ${isActive
                    ? "bg-[#0A66C2] text-white shadow-md"
                    : "text-gray-600 dark:text-slate-300 hover:text-gray-900 dark:hover:text-white hover:bg-gray-50 dark:hover:bg-slate-700/50"
                    }`}
                >
                  <Icon className={`w-3 h-3 lg:w-4 lg:h-4 shrink-0 ${isActive ? "text-white" : "text-orange-400 dark:text-orange-500"}`} />
                  <span className="truncate">{solve.title}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Main Content Card (Matches Screenshot Layout) */}
        <motion.div
          className="bg-white dark:bg-slate-800 rounded-[2rem] p-8 md:p-12 shadow-xl border border-gray-100 dark:border-slate-700"
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

            {/* Left Content (EXACT Content Preserved) */}
            <div className="lg:col-span-6 space-y-8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeSolve.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ duration: 0.4 }}
                  className="space-y-8"
                >

                  {/* Content Blocks */}
                  <div className="space-y-8">
                    {/* Large Title */}
                    <h3 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white leading-tight">
                      {activeSolve.title}
                    </h3>

                    {/* Exact original text fields mapped to clean feature blocks */}
                    <div className="space-y-6">
                      {/* Problem Section */}
                      <div className="flex items-start gap-4">
                        <div className="mt-1 p-2 bg-gray-50 dark:bg-slate-700 rounded-full border border-gray-100 dark:border-slate-600">
                          <XCircle className="w-5 h-5 text-gray-400 dark:text-slate-500 shrink-0" />
                        </div>
                        <div className="space-y-1">
                          <div className="text-xs font-bold text-gray-500 dark:text-slate-400 uppercase tracking-widest">The Legacy Pain Point</div>
                          <h4 className="text-base font-bold text-gray-900 dark:text-white">{activeSolve.problemTitle}</h4>
                          <p className="text-sm text-gray-600 dark:text-slate-400 leading-relaxed">{activeSolve.problemDesc}</p>
                        </div>
                      </div>

                      {/* Solution Section */}
                      <div className="flex items-start gap-4">
                        <div className="mt-1 p-2 bg-blue-50 dark:bg-blue-500/10 rounded-full border border-blue-100 dark:border-blue-500/20">
                          <CheckCircle2 className="w-5 h-5 text-[#0A66C2] dark:text-blue-400 shrink-0" />
                        </div>
                        <div className="space-y-1">
                          <div className="text-xs font-bold text-[#0A66C2] dark:text-blue-400 uppercase tracking-widest">The A4Tool Resolution</div>
                          <h4 className="text-base font-bold text-gray-900 dark:text-white">{activeSolve.solutionTitle}</h4>
                          <p className="text-sm text-gray-600 dark:text-slate-400 leading-relaxed">{activeSolve.solutionDesc}</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Testimonial Quote (Original outcome metric) */}
                  <div className="flex items-center gap-4 pt-6 border-t border-gray-100 dark:border-slate-700">
                    <div className="w-12 h-12 bg-gray-100 dark:bg-slate-700 rounded-full flex items-center justify-center shrink-0 overflow-hidden border border-gray-200 dark:border-slate-600">
                      <img src={`https://i.pravatar.cc/150?u=${activeSolve.id}`} alt="User" className="w-full h-full object-cover" />
                    </div>
                    <div className="border-l-2 border-orange-400 dark:border-orange-500 pl-4 py-1">
                      <p className="text-orange-500 dark:text-orange-400 font-medium italic text-sm md:text-base">
                        Achieved <span className="font-bold">{activeSolve.outcomeMetric}</span> {activeSolve.outcomeLabel.toLowerCase()} from day one.
                      </p>
                    </div>
                  </div>

                  {/* CTA Button */}
                  <div className="pt-2">
                    <button className="bg-[#0A66C2] hover:bg-blue-700 text-white px-8 py-3.5 rounded-full font-semibold flex items-center gap-2 transition-colors shadow-lg shadow-blue-500/25">
                      Learn How <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Right Side UI Mockup (Matches Screenshot Glow Card) */}
            <div className="lg:col-span-6 flex justify-center lg:justify-end w-full">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeSolve.id + "-ui"}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4 }}
                  className="w-full max-w-lg relative"
                >
                  <div className="relative w-full aspect-square md:aspect-auto md:min-h-[480px] flex items-center justify-center p-6 lg:p-10">
                    {/* Background decoration */}
                    <div className="absolute inset-0 bg-gradient-to-tr from-[#EAF3FA] to-white dark:from-slate-700 dark:to-slate-800 rounded-[2rem] shadow-sm border border-blue-100 dark:border-slate-600"></div>
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-3/4 bg-blue-400/20 dark:bg-blue-500/10 rounded-full blur-[80px]"></div>

                    {/* UI Mockup Container */}
                    <div className="relative w-full bg-white dark:bg-slate-900 rounded-xl shadow-2xl overflow-hidden border border-gray-100 dark:border-slate-700 p-6 z-10">
                      <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-slate-400 mb-5 pb-3 border-b border-gray-200/60 dark:border-slate-600/60">
                        <span className="w-2.5 h-2.5 rounded-full bg-[#0A66C2] dark:bg-blue-400 animate-pulse"></span>
                        <span className="font-bold uppercase tracking-wider">Live Sandbox Preview</span>
                      </div>
                      <ActiveUi />
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

          </div>
        </motion.div>
      </div>
    </section>
  );
}
