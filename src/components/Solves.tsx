"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  XCircle, 
  CheckCircle2, 
  ChevronRight, 
  FileSpreadsheet, 
  Clock, 
  UserCheck, 
  Laptop,
  ArrowRight,
  ShieldCheck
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
    id: "payroll-solv",
    title: "Payroll & Statutory Compliance",
    problemTitle: "Manual Excel runs & legacy portal submissions lead to high human errors.",
    problemDesc: "Statutory laws (PF, ESI, TDS) change frequently. Copied salary structures break easily, causing compliance mismatches, late filing fines, and worker grievances.",
    solutionTitle: "Automated, unified payroll engine connected directly to government portals.",
    solutionDesc: "Create standard salary CTC models, calculate monthly pay with 1-click, and generate government-ready ECR files for EPF, ESIC, and PT. Automated tax withholding under Section 192.",
    outcomeMetric: "99.9%",
    outcomeLabel: "Payroll accuracy achieved in first month",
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
            <span className="text-text-muted">Total Statutory EPF (ECR generated)</span>
            <span className="font-bold text-foreground">₹2,42,800.00</span>
          </div>
          <div className="flex justify-between text-xs">
            <span className="text-text-muted">TDS deducted (Form 24Q prep)</span>
            <span className="font-bold text-foreground">₹3,18,000.00</span>
          </div>
        </div>
        <div className="h-px bg-border-muted" />
        <div className="flex items-center justify-between bg-emerald-500/5 p-2.5 rounded-lg border border-emerald-500/15 text-[11px] text-emerald-600">
          <span className="flex items-center gap-1.5 font-semibold">
            <ShieldCheck className="w-4 h-4 text-emerald-500 shrink-0" />
            EPF Portal ECR validation code matched.
          </span>
        </div>
      </div>
    )
  },
  {
    id: "attendance-solv",
    title: "Attendance & LOP Processing",
    problemTitle: "Buddy punching and manual sync between hardware logs and payroll sheets.",
    problemDesc: "Processing attendance takes days of manual cross-checks. Late marks, shift rotations, and leave approvals are scattered, leading to wage leakage and employee friction.",
    solutionTitle: "Real-time biometric APIs and geofenced mobile attendance.",
    solutionDesc: "Biometric check-ins sync instantly. Shift configurations calculate Loss of Pay (LOP) and overtime details automatically, sending precise data straight to the payroll module.",
    outcomeMetric: "3.2%",
    outcomeLabel: "Total payroll leakage prevented",
    icon: Clock,
    uiMockup: () => (
      <div className="space-y-4">
        <div className="flex items-center justify-between border-b border-border-muted pb-3">
          <div>
            <span className="text-[10px] font-bold text-text-muted uppercase">Biometric Hub Connection</span>
            <div className="text-xs font-bold text-foreground">Active (4 Terminals Live)</div>
          </div>
          <span className="text-[10px] text-text-muted">Sync: 1m ago</span>
        </div>
        <div className="space-y-2">
          <div className="flex items-center justify-between p-2 rounded bg-background border border-border-muted text-xs">
            <span className="font-bold text-foreground">Branch: Bangalore HQ</span>
            <span className="text-emerald-500 font-bold">96% Punch-in</span>
          </div>
          <div className="flex items-center justify-between p-2 rounded bg-background border border-border-muted text-xs">
            <span className="font-bold text-foreground">Branch: Chennai Factory</span>
            <span className="text-emerald-500 font-bold">99% Punch-in</span>
          </div>
        </div>
        <div className="border border-amber-500/20 bg-amber-500/5 p-2.5 rounded-lg flex items-center justify-between text-[11px] text-amber-700 dark:text-amber-400">
          <span className="font-semibold">2 Late Punch-ins auto-deducted (LOP)</span>
          <span className="underline cursor-pointer font-bold">Review</span>
        </div>
      </div>
    )
  },
  {
    id: "onboarding-solv",
    title: "Onboarding & HR Operations",
    problemTitle: "Collecting identity files manually and release of fragmented offers.",
    problemDesc: "New hires send documents via email, leaving file folders unorganized. Statutory nominations are missed, delaying day-1 setup and decreasing candidate engagement.",
    solutionTitle: "Digitised candidate self-service onboarding portals.",
    solutionDesc: "Candidates upload personal files directly, triggering UAN validations and auto-filling EPFO Form 11 details. Aadhaar eSign makes document signing 100% paperless.",
    outcomeMetric: "4x",
    outcomeLabel: "Faster onboarding setup times",
    icon: UserCheck,
    uiMockup: () => (
      <div className="space-y-4">
        <div className="flex items-center justify-between border-b border-border-muted pb-2">
          <span className="text-xs font-bold text-foreground">Candidate Onboarding Status</span>
          <span className="text-[10px] text-primary font-bold uppercase">eSign Complete</span>
        </div>
        <div className="space-y-2 text-xs">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
            <span className="text-text-muted">Aadhaar eSign verified (Neeta Rao)</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
            <span className="text-text-muted">Form 11 statutory details generated</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
            <span className="text-text-muted">UAN check matching EPFO logs</span>
          </div>
        </div>
        <div className="p-3 border border-border-muted rounded-lg bg-background flex items-center justify-between">
          <div>
            <div className="text-[10px] font-bold text-text-muted">CORPORATE EMAIL</div>
            <div className="text-xs font-bold text-foreground">n.rao@enterprise.com</div>
          </div>
          <span className="px-2 py-0.5 bg-primary/10 text-primary border border-primary/20 rounded text-[10px] font-bold">Active</span>
        </div>
      </div>
    )
  },
  {
    id: "assets-solv",
    title: "Asset Allocation & Recovery",
    problemTitle: "Laptops are lost during remote employee exit clearances.",
    problemDesc: "IT equipment tracking is scattered across spreadsheets. When an employee leaves, tracking their serial numbers, models, and accessories takes days, causing asset leakage.",
    solutionTitle: "Built-in hardware registry tied to employee profiles.",
    solutionDesc: "Provision laptops, monitors, and keys with strict serial logging. The recovery ledger automatically links to the Exit Clearance tasklist, blocking FNF release until verified.",
    outcomeMetric: "0%",
    outcomeLabel: "Asset recovery leakage for exits",
    icon: Laptop,
    uiMockup: () => (
      <div className="space-y-4">
        <div className="flex items-center justify-between border-b border-border-muted pb-2">
          <span className="text-xs font-bold text-foreground">Offboarding Checklist</span>
          <span className="text-[10px] text-amber-500 font-bold uppercase font-mono">Asset Return Pending</span>
        </div>
        <div className="space-y-2 text-xs">
          <div className="flex items-center justify-between p-2 rounded border border-emerald-500/20 bg-emerald-500/5">
            <span className="text-foreground">1. Laptop (SN: SL-MCB-0284)</span>
            <span className="text-emerald-500 font-bold flex items-center gap-0.5"><CheckCircle2 className="w-3.5 h-3.5" /> Returned</span>
          </div>
          <div className="flex items-center justify-between p-2 rounded border border-border-muted bg-background">
            <span className="text-text-muted">2. External Monitor (SN: SL-HD-9082)</span>
            <span className="text-text-muted font-medium">Pending Pickup</span>
          </div>
        </div>
        <div className="p-2.5 bg-red-500/5 border border-red-500/15 text-red-500 rounded-lg text-[10px] font-bold flex items-center gap-1.5">
          <XCircle className="w-4 h-4 text-red-500 shrink-0" />
          Full & Final (FNF) payout locked until all assets are checked.
        </div>
      </div>
    )
  }
];

export default function Solves() {
  const [activeIdx, setActiveIdx] = useState(0);
  const activeSolve = SOLUTIONS[activeIdx];
  const ActiveIcon = activeSolve.icon;
  const ActiveUi = activeSolve.uiMockup;

  return (
    <section id="solutions" className="py-20 md:py-28 bg-background border-b border-border-muted overflow-hidden transition-colors duration-250">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="max-w-3xl mb-16">
          <span className="text-xs font-bold text-primary uppercase tracking-widest bg-primary/5 border border-primary/10 px-3 py-1 rounded-full">
            The A4Tool Blueprint
          </span>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground mt-4 mb-4">
            Unified Systems Solve Legacy Fragmented Problems.
          </h2>
          <p className="text-base text-text-muted">
            Instead of stitching together payroll tools, biometric tracking, asset folders, and ATS platforms, A4Tool operates on a single database. When information changes, it cascades everywhere instantly.
          </p>
        </div>

        {/* Tab-driven Problem/Solution Board */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* LEFT: Selector Column */}
          <div className="lg:col-span-4 space-y-3">
            {SOLUTIONS.map((solve, idx) => {
              const Icon = solve.icon;
              const isActive = idx === activeIdx;

              return (
                <button
                  key={solve.id}
                  onClick={() => setActiveIdx(idx)}
                  className={`w-full text-left p-4 rounded-xl border transition-all flex items-center justify-between cursor-pointer ${
                    isActive 
                      ? "border-primary bg-foreground text-background shadow-md"
                      : "border-border-muted bg-card hover:bg-background text-text-muted hover:text-foreground"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-lg ${isActive ? "bg-primary text-white" : "bg-background border border-border-muted text-text-muted"}`}>
                      <Icon className="w-4 h-4" />
                    </div>
                    <span className="text-sm font-bold">{solve.title}</span>
                  </div>
                  <ChevronRight className={`w-4 h-4 transition-transform ${isActive ? "translate-x-1" : "opacity-40"}`} />
                </button>
              );
            })}
          </div>

          {/* RIGHT: Detailed Comparison and Visual Component */}
          <div className="lg:col-span-8 border border-border-muted rounded-2xl p-6 md:p-8 bg-card grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch min-h-[420px]">
            
            {/* Context Info */}
            <div className="flex flex-col justify-between">
              <div className="space-y-6">
                {/* Heading */}
                <div className="flex items-center gap-2">
                  <ActiveIcon className="w-5 h-5 text-primary" />
                  <span className="text-xs font-bold text-text-muted uppercase tracking-widest">{activeSolve.title} Comparison</span>
                </div>

                {/* Problem Section */}
                <div className="space-y-2">
                  <div className="flex items-center gap-1.5 text-red-500 font-bold text-xs uppercase tracking-wide">
                    <XCircle className="w-4 h-4 text-red-500" />
                    <span>The Legacy Pain Point</span>
                  </div>
                  <h4 className="text-sm font-bold text-foreground">{activeSolve.problemTitle}</h4>
                  <p className="text-xs md:text-sm text-text-muted leading-relaxed">{activeSolve.problemDesc}</p>
                </div>

                {/* Solution Section */}
                <div className="space-y-2">
                  <div className="flex items-center gap-1.5 text-emerald-500 font-bold text-xs uppercase tracking-wide">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                    <span>The A4Tool Resolution</span>
                  </div>
                  <h4 className="text-sm font-bold text-foreground">{activeSolve.solutionTitle}</h4>
                  <p className="text-xs md:text-sm text-text-muted leading-relaxed">{activeSolve.solutionDesc}</p>
                </div>
              </div>

              {/* Outcomes Indicator */}
              <div className="mt-8 pt-4 border-t border-border-muted flex items-center gap-4">
                <span className="text-3xl font-black text-foreground">{activeSolve.outcomeMetric}</span>
                <span className="text-xs text-text-muted font-bold leading-tight">{activeSolve.outcomeLabel}</span>
              </div>
            </div>

            {/* Simulated Live UI Card */}
            <div className="border border-border-muted rounded-xl bg-background p-5 shadow-xs flex flex-col justify-between min-h-[280px]">
              <div>
                <div className="flex items-center gap-1.5 text-xs text-text-muted mb-4 pb-2 border-b border-border-muted">
                  <span className="w-2.5 h-2.5 rounded-full bg-primary animate-pulse"></span>
                  <span className="font-bold text-foreground">A4Tool Live Sandbox preview</span>
                </div>
                
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeSolve.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                  >
                    <ActiveUi />
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="mt-4 pt-3 border-t border-border-muted text-center">
                <a 
                  href="#showcase" 
                  className="inline-flex items-center gap-1 text-[11px] font-bold text-primary hover:text-primary-hover uppercase tracking-wider cursor-pointer"
                >
                  Explore Module Details
                  <ArrowRight className="w-3 h-3" />
                </a>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
