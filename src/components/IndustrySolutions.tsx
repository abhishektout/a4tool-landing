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
    <section id="industries" className="py-8 md:py-12 bg-background border-t border-border-muted transition-colors duration-250">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold text-primary uppercase tracking-widest bg-primary/5 border border-primary/10 px-3 py-1 rounded-full">
            Tailored Industry Solutions
          </span>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground mt-4 mb-4">
            Built for Your Industry's Regulatory Reality.
          </h2>
          <p className="text-base text-text-muted">
            A software team, a textile mill, and a retail store operate differently. A4Tool ships custom templates to match your sector's specific workflows and compliance realities.
          </p>
        </div>

        {/* Tab Selection */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-12">
          {INDUSTRIES.map((ind) => {
            const Icon = ind.icon;
            const isActive = ind.id === activeTab;
            
            return (
              <button
                key={ind.id}
                onClick={() => setActiveTab(ind.id)}
                className={`flex items-center justify-center gap-2 p-3 sm:px-4 sm:py-3 rounded-xl border text-[11px] sm:text-xs md:text-sm font-bold transition-all cursor-pointer h-full ${
                  isActive 
                    ? "bg-foreground text-background border-foreground shadow-md"
                    : "border-border-muted bg-card text-text-muted hover:bg-background hover:text-foreground"
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{ind.name}</span>
              </button>
            );
          })}
        </div>

        {/* Comparison Details Dashboard */}
        <div className="max-w-5xl mx-auto border border-border-muted rounded-2xl bg-card p-6 md:p-10 shadow-xs relative overflow-hidden">
          <div className="hidden md:block absolute top-0 right-0 bg-background text-text-muted text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-bl border-l border-b border-border-muted max-w-[50%] truncate">
            {currentIndustry.useCase}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            {/* Left: Problems */}
            <div className="lg:col-span-6 flex flex-col justify-between space-y-8">
              <div className="space-y-6">
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-primary/5 text-primary border border-primary/10 rounded-xl">
                    <ActiveIcon className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-text-muted uppercase tracking-widest">Industry Realities</span>
                    <h3 className="text-xl font-bold text-foreground">{currentIndustry.name}</h3>
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="text-xs font-bold text-text-muted uppercase tracking-wide flex items-center gap-1.5">
                    <AlertTriangle className="w-4 h-4 text-amber-500" />
                    Key Friction Points
                  </h4>
                  <ul className="space-y-3 text-xs md:text-sm text-text-muted leading-relaxed">
                    {currentIndustry.problems.map((prob, i) => (
                      <li key={i} className="flex items-start gap-2.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-border-muted shrink-0 mt-2"></span>
                        <span>{prob}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-6 border-t border-border-muted mt-4">
                <a 
                  href="#demo"
                  className="inline-flex w-full lg:w-auto justify-center items-center gap-2 px-5 py-3 rounded-lg bg-foreground text-background font-bold text-xs hover:opacity-90 transition-opacity shadow-xs"
                >
                  Configure For My Industry
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {/* Right: Metrics & Outcomes */}
            <div className="lg:col-span-6 border-t pt-8 mt-4 lg:border-t-0 lg:pt-0 lg:mt-0 lg:border-l border-border-muted lg:pl-10 flex flex-col justify-between space-y-6">
              <div className="space-y-6">
                <h4 className="text-xs font-bold text-text-muted uppercase tracking-wide flex items-center gap-1.5">
                  <CheckCircle className="w-4 h-4 text-emerald-500" />
                  Verified Business Outcomes
                </h4>
                
                <div className="space-y-6">
                  {currentIndustry.outcomes.map((out, i) => (
                    <div key={i} className="flex gap-4">
                      <div className="text-3xl font-extrabold text-primary min-w-[70px] shrink-0">
                        {out.metric}
                      </div>
                      <div>
                        <h5 className="text-xs font-bold text-foreground uppercase tracking-wider">{out.label}</h5>
                        <p className="text-xs text-text-muted leading-relaxed mt-0.5">{out.details}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-4 bg-background border border-border-muted rounded-xl text-[11px] text-text-muted leading-relaxed">
                * All statistics are compiled from actual operational customer studies (A4Tool customer database 2025).
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
