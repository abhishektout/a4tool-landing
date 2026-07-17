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

/* ── Stagger + spring animation variants ── */
const selectorContainerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.1,
    },
  },
};

const selectorItemVariants = {
  hidden: { opacity: 0, x: -40, scale: 0.92 },
  visible: {
    opacity: 1,
    x: 0,
    scale: 1,
    transition: {
      type: "spring" as const,
      stiffness: 260,
      damping: 20,
      mass: 0.8,
    },
  },
};

const panelEntranceVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.96 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      type: "spring" as const,
      stiffness: 200,
      damping: 22,
      mass: 1,
      delay: 0.35,
    },
  },
};

const contentSpring = {
  type: "spring" as const,
  stiffness: 300,
  damping: 24,
  mass: 0.7,
};

const detailStaggerContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.07,
      delayChildren: 0.05,
    },
  },
};

const detailItemVariants = {
  hidden: { opacity: 0, y: 14 },
  visible: {
    opacity: 1,
    y: 0,
    transition: contentSpring,
  },
};

export default function Solves({ initialIndex = 0 }: { initialIndex?: number }) {
  const [activeIdx, setActiveIdx] = useState(Math.min(initialIndex, SOLUTIONS.length - 1));
  const activeSolve = SOLUTIONS[activeIdx];
  const ActiveIcon = activeSolve.icon;
  const ActiveUi = activeSolve.uiMockup;

  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-80px" });

  return (
    <section id="solutions" className="py-8 md:py-12 bg-background border-b border-border-muted overflow-hidden transition-colors duration-250">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" ref={sectionRef}>
        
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
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* LEFT: Selector Column — staggered scroll entrance */}
          <motion.div
            className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-1 lg:col-span-4 gap-2 lg:gap-3 lg:h-full"
            variants={selectorContainerVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
          >
            {SOLUTIONS.map((solve, idx) => {
              const Icon = solve.icon;
              const isActive = idx === activeIdx;

              return (
                <motion.button
                  key={solve.id}
                  variants={selectorItemVariants}
                  whileHover={{ scale: 1.02, x: 4 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setActiveIdx(idx)}
                  className={`w-full h-full text-left p-3 lg:p-4 rounded-xl border transition-colors flex flex-col lg:flex-row items-start lg:items-center justify-between gap-2 lg:gap-0 cursor-pointer ${
                    isActive 
                      ? "border-primary bg-[var(--card-active)] text-foreground shadow-md"
                      : "border-border-muted bg-card hover:bg-background text-text-muted hover:text-foreground"
                  }`}
                >
                  <div className="flex flex-col lg:flex-row items-start lg:items-center gap-2 lg:gap-3">
                    <motion.div
                      className={`p-2 rounded-lg shrink-0 ${isActive ? "bg-primary text-white" : "bg-background border border-border-muted text-text-muted"}`}
                      animate={isActive ? { rotate: [0, -8, 8, 0] } : { rotate: 0 }}
                      transition={isActive ? { type: "tween", duration: 0.4, ease: "easeInOut" } : { type: "spring", stiffness: 400, damping: 12 }}
                    >
                      <Icon className="w-4 h-4" />
                    </motion.div>
                    <span className="text-[10px] sm:text-xs lg:text-sm font-bold leading-tight">{solve.title}</span>
                  </div>
                  <motion.div
                    animate={isActive ? { x: 4, opacity: 1 } : { x: 0, opacity: 0.4 }}
                    transition={contentSpring}
                    className="hidden lg:block shrink-0"
                  >
                    <ChevronRight className={`w-4 h-4 ${isActive ? "text-primary" : ""}`} />
                  </motion.div>
                </motion.button>
              );
            })}
          </motion.div>

          {/* RIGHT: Detailed Comparison and Visual Component — spring entrance */}
          <motion.div
            className="lg:col-span-8 border border-border-muted rounded-2xl p-6 md:p-8 bg-card grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch min-h-[420px]"
            variants={panelEntranceVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
          >
            
            {/* Context Info — staggered detail sections on tab switch */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeSolve.id + "-info"}
                className="flex flex-col justify-between"
                variants={detailStaggerContainer}
                initial="hidden"
                animate="visible"
                exit="hidden"
              >
                <div className="space-y-6">
                  {/* Heading */}
                  <motion.div className="flex items-center gap-2" variants={detailItemVariants}>
                    <motion.div
                      key={activeSolve.id + "-icon"}
                      initial={{ rotate: -90, scale: 0.5, opacity: 0 }}
                      animate={{ rotate: 0, scale: 1, opacity: 1 }}
                      transition={{ type: "spring", stiffness: 350, damping: 15 }}
                    >
                      <ActiveIcon className="w-5 h-5 text-primary" />
                    </motion.div>
                    <span className="text-xs font-bold text-text-muted uppercase tracking-widest">{activeSolve.title} Comparison</span>
                  </motion.div>

                  {/* Problem Section */}
                  <motion.div className="space-y-2" variants={detailItemVariants}>
                    <div className="flex items-center gap-1.5 text-red-500 font-bold text-xs uppercase tracking-wide">
                      <XCircle className="w-4 h-4 text-red-500" />
                      <span>The Legacy Pain Point</span>
                    </div>
                    <h4 className="text-sm font-bold text-foreground">{activeSolve.problemTitle}</h4>
                    <p className="text-xs md:text-sm text-text-muted leading-relaxed">{activeSolve.problemDesc}</p>
                  </motion.div>

                  {/* Solution Section */}
                  <motion.div className="space-y-2" variants={detailItemVariants}>
                    <div className="flex items-center gap-1.5 text-emerald-500 font-bold text-xs uppercase tracking-wide">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                      <span>The A4Tool Resolution</span>
                    </div>
                    <h4 className="text-sm font-bold text-foreground">{activeSolve.solutionTitle}</h4>
                    <p className="text-xs md:text-sm text-text-muted leading-relaxed">{activeSolve.solutionDesc}</p>
                  </motion.div>
                </div>

                {/* Outcomes Indicator */}
                <motion.div
                  className="mt-8 pt-4 border-t border-border-muted flex items-center gap-4"
                  variants={detailItemVariants}
                >
                  <motion.span
                    className="text-3xl font-black text-foreground"
                    key={activeSolve.outcomeMetric}
                    initial={{ scale: 0.6, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: "spring", stiffness: 400, damping: 14, delay: 0.15 }}
                  >
                    {activeSolve.outcomeMetric}
                  </motion.span>
                  <span className="text-xs text-text-muted font-bold leading-tight">{activeSolve.outcomeLabel}</span>
                </motion.div>
              </motion.div>
            </AnimatePresence>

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
                    initial={{ opacity: 0, y: 18, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -12, scale: 0.97 }}
                    transition={contentSpring}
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

          </motion.div>

        </div>

      </div>
    </section>
  );
}
