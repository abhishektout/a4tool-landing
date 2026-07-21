"use client";

import { motion } from "framer-motion";
import { 
  X, 
  Check, 
  ArrowRight,
  TrendingDown,
  ShieldCheck,
  Zap,
  Users
} from "lucide-react";

interface ComparisonCard {
  title: string;
  category: string;
  legacyProblem: string;
  a4toolSolution: string;
  metrics: string;
}

const COMPARISONS: ComparisonCard[] = [
  {
    category: "Indian Payroll & Regimes",
    title: "Old vs. New Tax Regimes",
    legacyProblem: "HR handles manual Excel recalculations, struggling with rent receipts validation, HRA exemptions, and Section 80C checks.",
    a4toolSolution: "Automated regime calculators for both Old & New tax regimes. Employees self-upload declarations, auto-validating TDS deductions.",
    metrics: "Zero compliance errors"
  },
  {
    category: "Attendance & Wage Bills",
    title: "Biometric & Attendance Leakage",
    legacyProblem: "HR copy-pastes card swipes from office doors into attendance registers, manually calculating Loss of Pay (LOP) days.",
    a4toolSolution: "Real-time biometric terminal APIs and geofenced check-ins sync punches directly into the monthly payroll registers.",
    metrics: "Save 3.2% wage bill"
  },
  {
    category: "Statutory Reporting",
    title: "EPFO ECR Portal Submissions",
    legacyProblem: "Drafting EPFO/ESIC text challans takes days. Small errors trigger portal validation failures and 18% p.a. late penalty rates.",
    a4toolSolution: "1-click generation of fully pre-validated EPFO ECR files, guaranteed to pass government portals without audit warnings.",
    metrics: "1-Click portal approval"
  },
  {
    category: "Asset Recovery",
    title: "Offboarding Hardware Losses",
    legacyProblem: "Distributed laptops go missing during remote exits. FNF clearance payments are released before IT checks serial handbacks.",
    a4toolSolution: "IT asset ledger locks full and final (FNF) settlements automatically until assigned laptops are verified as returned.",
    metrics: "0% hardware loss rate"
  }
];

export default function WhySwitch() {
  return (
    <section id="why-switch" className="py-8 md:py-12 bg-[#E8F3FC] dark:bg-slate-900/50 transition-colors duration-250">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold text-[#0A66C2] dark:text-blue-400 uppercase tracking-widest bg-blue-50 dark:bg-blue-500/10 border border-blue-100 dark:border-blue-500/20 px-3 py-1 rounded-full">
            The Migration Advantage
          </span>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-gray-900 dark:text-white mt-4 mb-4">
            Why Companies Switch to A4Tool
          </h2>
          <p className="text-base text-gray-600 dark:text-slate-400">
            Indian enterprises operate under heavy compliance burdens. A4Tool replaces disjointed spreadsheets and fragmented tools with a compliance-first database.
          </p>
        </div>

        {/* Comparison Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {COMPARISONS.map((comp, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className="enterprise-card p-6 md:p-8 rounded-[2rem] flex flex-col justify-between"
            >
              <div>
                <span className="text-[10px] font-extrabold uppercase text-[#0A66C2] dark:text-blue-400 bg-blue-50 dark:bg-blue-500/10 px-2 py-0.5 rounded tracking-wider">
                  {comp.category}
                </span>
                
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mt-3 mb-5">
                  {comp.title}
                </h3>

                {/* Legacy Problem Card */}
                <div className="flex gap-3 mb-4 p-3 bg-red-500/5 border border-red-500/10 rounded-xl">
                  <X className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                  <div>
                    <span className="text-[10px] font-bold text-red-700 dark:text-red-400 uppercase tracking-wider block">Disjointed Tools & Spreadsheets</span>
                    <p className="text-xs md:text-sm text-gray-600 dark:text-slate-400 mt-1 leading-relaxed">{comp.legacyProblem}</p>
                  </div>
                </div>

                {/* A4Tool Solution Card */}
                <div className="flex gap-3 p-3 bg-emerald-500/5 border border-emerald-500/10 rounded-xl">
                  <Check className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                  <div>
                    <span className="text-[10px] font-bold text-emerald-700 dark:text-emerald-400 uppercase tracking-wider block">A4Tool Workforce OS</span>
                    <p className="text-xs md:text-sm text-gray-900 dark:text-white mt-1 leading-relaxed font-medium">{comp.a4toolSolution}</p>
                  </div>
                </div>
              </div>

              {/* Bottom Metrics Bar */}
              <div className="mt-6 pt-4 border-t border-gray-100 dark:border-slate-700 flex justify-between items-center text-xs">
                <span className="text-gray-600 dark:text-slate-400">Target Outcome:</span>
                <span className="font-bold text-[#0A66C2] dark:text-blue-400 flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-500" />
                  {comp.metrics}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Summary Metric Callout */}
        <div className="mt-16 text-center max-w-lg mx-auto">
          <div className="inline-flex items-center gap-6 p-4 rounded-full border border-gray-100 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-xs">
            <span className="flex items-center gap-1.5 text-xs font-bold text-gray-900 dark:text-white">
              <Zap className="w-4 h-4 text-amber-500" />
              Migration Done in 7 Days
            </span>
            <div className="h-4 w-px bg-border-muted" />
            <a href="#demo" className="text-xs text-[#0A66C2] dark:text-blue-400 font-bold hover:underline inline-flex items-center gap-1">
              Talk to Migration Team
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}
