"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Cpu,
  Factory,
  ShoppingBag,
  Building2,
  CheckCircle,
  AlertTriangle,
  ArrowRight,
  ShieldCheck,
  TrendingUp,
  Percent
} from "lucide-react";

interface IndustryData {
  id: string;
  name: string;
  icon: any;
  problems: string[];
  outcomes: { metric: string; label: string; details: string }[];
  useCase: string;
}

const INDUSTRIES: IndustryData[] = [
  {
    id: "tech",
    name: "Technology & SaaS",
    icon: Cpu,
    problems: [
      "Fragmented remote onboarding across multiple states with different Professional Tax (PT) structures.",
      "High developer turnover requiring rapid Full & Final (FNF) settlements and immediate IT device recovery.",
      "Validating high-volume investment tax declarations and rent receipts manually under pressure."
    ],
    outcomes: [
      { metric: "100%", label: "Asset Recovery Rate", details: "Exit checklists auto-lock FNF clearance until laptop serials verify in the IT ledger." },
      { metric: "4.2x", label: "Faster Onboarding", details: "Self-service portal uploads candidate files directly to EPFO UAN checks." },
      { metric: "₹0", label: "TDS Filing Defaults", details: "Auto-computed Form 24Q logs ensure error-free tax withholding on salary runs." }
    ],
    useCase: "Optimized for high-growth tech teams from 50 to 1,500+ employees."
  },
  {
    id: "mfg",
    name: "Manufacturing & Core Industry",
    icon: Factory,
    problems: [
      "Struggling to track 24/7 rotating shifts and overtime allowances across factory locations.",
      "Static biometric machines getting offline, causing manual attendance spreadsheet transfers.",
      "Regulatory audits on state minimum wages, gratuity liabilities, and contractor ESIC payments."
    ],
    outcomes: [
      { metric: "4.8%", label: "Leakage Prevented", details: "Live biometric sync captures exact late punch-ins and lunch breaks." },
      { metric: "4 Hours", label: "Audit Preparation", details: "Statutory compliance registers (Form C, Wage Slip logs) are generated in 1 click." },
      { metric: "0 Case", label: "Contractor Compliance Gap", details: "Verify contractor workers' PF status online before processing service bills." }
    ],
    useCase: "Engineered for factories, warehouses, and plant sites under Indian Labour Laws."
  },
  {
    id: "retail",
    name: "Retail & Quick Service Restaurants (QSR)",
    icon: ShoppingBag,
    problems: [
      "High hourly workforce turnover requiring continuous onboarding and immediate daily payouts.",
      "Unplanned shift swapping at store locations, causing roster mismatches and overtime errors.",
      "Field employees clocking in outside store locations, inflating billable hours."
    ],
    outcomes: [
      { metric: "5 Mins", label: "Store Hire Onboarding", details: "Candidates scan store QR codes to upload ID cards and submit tax declarations." },
      { metric: "150m", label: "GPS Geofence Accuracy", details: "Mobile clock-ins lock check-ins strictly to store borders." },
      { metric: "99.9%", label: "Daily Wage Precision", details: "Hourly shift rosters translate to instant daily pay slips automatically." }
    ],
    useCase: "Tailored for multi-outlet retail chains, QSRs, and direct field executives."
  },
  {
    id: "bfsi",
    name: "Banking & Financial Services (BFSI)",
    icon: Building2,
    problems: [
      "Rigid security compliance (SOC2, ISO 27001) requiring isolated data and access logs.",
      "Complexity in calculating performance incentives and variable broker commissions.",
      "Managing regional compliance rules across thousands of remote agents and loan checkers."
    ],
    outcomes: [
      { metric: "SOC2", label: "Standard Achieved", details: "All files encrypted with AES-256 and stored inside Indian AWS data rooms." },
      { metric: "1 Click", label: "Incentive Processing", details: "Target OKR achievements feed directly into monthly payroll registers." },
      { metric: "0 Leak", label: "Sensitive File Access", details: "Granular role access locks payroll data to authorized finance managers only." }
    ],
    useCase: "Secured for banks, NBFCs, fintech, and insurance firms."
  }
];

export default function IndustrySolutions() {
  const [activeTab, setActiveTab] = useState("tech");
  const currentIndustry = INDUSTRIES.find(ind => ind.id === activeTab)!;
  const ActiveIcon = currentIndustry.icon;

  return (
    <section id="industries" className="py-16 md:py-24 bg-[#E8F3FC] dark:bg-slate-900/50 overflow-hidden transition-colors duration-250">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-bold text-[#0A66C2] dark:text-blue-400 uppercase tracking-widest bg-blue-50 dark:bg-blue-500/10 border border-blue-100 dark:border-blue-500/20 px-3 py-1 rounded-full">
            Tailored Industry Solutions
          </span>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-gray-900 dark:text-white mt-4 mb-4">
            Built for Your Industry's Regulatory Reality.
          </h2>
          <p className="text-base text-gray-600 dark:text-slate-400">
            A software team, a textile mill, and a retail store operate differently. A4Tool ships custom templates to match your sector's specific workflows and compliance realities.
          </p>
        </div>

        {/* Top Horizontal Tabs (Single-line scrolling pill) */}
        <div className="flex justify-center mb-10 w-full px-2 md:px-4">
          <div className="grid grid-cols-2 md:flex md:flex-wrap md:justify-center items-stretch md:items-center gap-2 md:gap-1.5 bg-white dark:bg-slate-800 rounded-2xl md:rounded-full p-2 md:p-1.5 shadow-sm border border-gray-100 dark:border-slate-700 w-full md:w-auto">
            {INDUSTRIES.map((ind) => {
              const isActive = ind.id === activeTab;
              const Icon = ind.icon;
              return (
                <button
                  key={ind.id}
                  onClick={() => setActiveTab(ind.id)}
                  className={`flex items-center justify-center gap-1.5 px-2 py-2 lg:px-5 lg:py-2.5 rounded-xl md:rounded-full text-xs lg:text-[13px] font-semibold transition-all w-full md:w-auto md:whitespace-nowrap text-center ${isActive
                    ? "bg-[#0A66C2] text-white shadow-md"
                    : "text-gray-600 dark:text-slate-300 hover:text-gray-900 dark:hover:text-white hover:bg-gray-50 dark:hover:bg-slate-700/50"
                    }`}
                >
                  <Icon className={`w-3.5 h-3.5 lg:w-4 lg:h-4 shrink-0 ${isActive ? "text-white" : "text-orange-400 dark:text-orange-500"}`} />
                  <span className="truncate">{ind.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Main Content Card (Matches Solves.tsx Layout) */}
        <motion.div
          className="bg-white dark:bg-slate-800 rounded-[2rem] p-8 md:p-12 shadow-xl border border-gray-100 dark:border-slate-700"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

            {/* Left Content (Problems & Use Case) */}
            <div className="lg:col-span-6 space-y-8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ duration: 0.4 }}
                  className="space-y-8"
                >
                  <div className="space-y-8">
                    {/* Large Title */}
                    <div className="flex items-center gap-3">
                      <div className="p-3 bg-blue-50 dark:bg-blue-500/10 text-[#0A66C2] dark:text-blue-400 rounded-2xl border border-blue-100 dark:border-blue-500/20">
                        <ActiveIcon className="w-6 h-6" />
                      </div>
                      <h3 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white leading-tight">
                        {currentIndustry.name}
                      </h3>
                    </div>

                    {/* Problems List styled like a feature block */}
                    <div className="space-y-6">
                      <div className="flex items-start gap-4">
                        <div className="mt-1 p-2 bg-gray-50 dark:bg-slate-700 rounded-full border border-gray-100 dark:border-slate-600">
                          <AlertTriangle className="w-5 h-5 text-gray-400 dark:text-slate-500 shrink-0" />
                        </div>
                        <div className="space-y-3">
                          <div className="text-xs font-bold text-gray-500 dark:text-slate-400 uppercase tracking-widest">Key Friction Points</div>
                          <ul className="space-y-3 text-sm text-gray-600 dark:text-slate-400 leading-relaxed">
                            {currentIndustry.problems.map((prob, i) => (
                              <li key={i} className="flex items-start gap-2.5">
                                <span className="w-1.5 h-1.5 rounded-full bg-gray-400 dark:bg-slate-500 shrink-0 mt-2"></span>
                                <span>{prob}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Testimonial-Style Quote (Mapped from Use Case) */}
                  <div className="flex items-center gap-4 pt-6 border-t border-gray-100 dark:border-slate-700">
                    <div className="border-l-2 border-orange-400 dark:border-orange-500 pl-4 py-1">
                      <p className="text-orange-500 dark:text-orange-400 font-medium italic text-sm md:text-base">
                        {currentIndustry.useCase}
                      </p>
                    </div>
                  </div>

                  {/* CTA Button */}
                  <div className="pt-2">
                    <button className="bg-[#0A66C2] hover:bg-blue-700 text-white px-8 py-3.5 rounded-full font-semibold flex items-center gap-2 transition-colors shadow-lg shadow-blue-500/25" onClick={(e) => {
                      e.preventDefault();
                      document.getElementById('demo')?.scrollIntoView({ behavior: 'smooth' });
                    }}>
                      Configure For My Industry <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Right Side Dashboard (Outcomes inside glowing container) */}
            <div className="lg:col-span-6 flex justify-center lg:justify-end w-full">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab + "-outcomes"}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4 }}
                  className="w-full max-w-lg relative"
                >
                  <div className="relative w-full aspect-square md:aspect-auto md:min-h-[480px] flex items-center justify-center p-6 lg:p-10">
                    {/* Background decoration (Matches Solves.tsx) */}
                    <div className="absolute inset-0 bg-gradient-to-tr from-[#EAF3FA] to-white dark:from-slate-700 dark:to-slate-800 rounded-[2rem] shadow-sm border border-blue-100 dark:border-slate-600"></div>
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-3/4 bg-blue-400/20 dark:bg-blue-500/10 rounded-full blur-[80px]"></div>

                    {/* Dashboard Container for Outcomes */}
                    <div className="relative w-full bg-white dark:bg-slate-900 rounded-xl shadow-2xl overflow-hidden border border-gray-100 dark:border-slate-700 p-6 z-10 flex flex-col h-full">
                      <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-slate-400 mb-6 pb-4 border-b border-gray-200/60 dark:border-slate-600/60">
                        <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
                        <span className="font-bold uppercase tracking-wider flex items-center gap-1.5">
                          <CheckCircle className="w-3.5 h-3.5 text-emerald-500" /> Verified Outcomes
                        </span>
                      </div>

                      <div className="flex-1 space-y-6">
                        {currentIndustry.outcomes.map((out, i) => (
                          <div key={i} className="flex gap-4">
                            <div className="text-3xl font-extrabold text-[#0A66C2] dark:text-blue-400 min-w-[75px] shrink-0">
                              {out.metric}
                            </div>
                            <div>
                              <h5 className="text-xs font-bold text-gray-900 dark:text-white uppercase tracking-wider">{out.label}</h5>
                              <p className="text-xs text-gray-600 dark:text-slate-400 leading-relaxed mt-0.5">{out.details}</p>
                            </div>
                          </div>
                        ))}
                      </div>

                      <div className="mt-8 p-4 bg-gray-50 dark:bg-slate-800/50 border border-gray-100 dark:border-slate-700/50 rounded-xl text-[10px] text-gray-500 dark:text-slate-500 leading-relaxed">
                        * All statistics are compiled from actual operational customer studies (A4Tool customer database 2025).
                      </div>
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
