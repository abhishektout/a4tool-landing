"use client";

import { motion, AnimatePresence } from "framer-motion";
import { ModuleKey } from "./Onboarding";
import {
  ArrowRight,
  Play,
  CreditCard,
  Clock,
  UserCheck,
  Laptop,
  ShieldCheck,
  Percent,
  CheckCircle2,
  AlertCircle,
  Download,
  Search,
  Plus
} from "lucide-react";
import { useState } from "react";

import SplitText from "@/Animations/SplitTest";

const handleAnimationComplete = () => {
  console.log('All letters have animated!');
};

interface HeroProps {
  activeSelections: ModuleKey[];
  onSetSelection: (key: ModuleKey) => void;
}

export default function Hero({ activeSelections, onSetSelection }: HeroProps) {
  // Determine primary interest
  const hasPayroll = activeSelections.includes("payroll");
  const hasAttendance = activeSelections.includes("attendance");
  const hasRecruitment = activeSelections.includes("recruitment");
  const hasPerformance = activeSelections.includes("performance");
  const hasAssets = activeSelections.includes("assets");

  // Determine dynamic copy
  let headline = "The Compliance-First Workforce Operating System.";
  let subtitle = "Consolidate Indian payroll, biometric attendance, tax proof validation, and asset allocation into a single database. Zero integration code, zero compliance errors.";
  let focusModule: ModuleKey = "complete";

  if (activeSelections.includes("complete") || activeSelections.length === 0) {
    headline = "The Compliance-First Workforce Operating System.";
    subtitle = "Consolidate Indian payroll, biometric attendance, tax proof validation, and asset allocation into a single database. Zero integration code, zero compliance errors.";
    focusModule = "complete";
  } else if (hasPayroll && !hasAttendance) {
    headline = "100% Compliant Indian Payroll. Automated. Zero Errors.";
    subtitle = "Handle TDS, PF, ESIC, PT, and labour compliance instantly. Restructure salaries, calculate custom tax deductions, and payout with a single click.";
    focusModule = "payroll";
  } else if (hasAttendance && !hasPayroll) {
    headline = "Precision Attendance, Roster Planning & Field Tracking.";
    subtitle = "Eliminate time theft. Geofenced mobile clock-ins, automated shift rosters, and real-time biometric integrations that feed directly into payroll.";
    focusModule = "attendance";
  } else if (hasRecruitment) {
    headline = "Zero-Paper Onboarding, ATS, and Full & Final Settlements.";
    subtitle = "Attract top talent, complete digitised paperwork, release automated offer letters, and handle complex FNF settlements accurately in minutes.";
    focusModule = "recruitment";
  } else if (hasAssets) {
    headline = "Enterprise Asset Management. Automated Provisioning.";
    subtitle = "Track hardware lifecycles, assign software licenses, and manage bulk asset recoveries during employee offboarding with complete visibility.";
    focusModule = "assets";
  } else if (hasPayroll && hasAttendance) {
    headline = "Unify Attendance Tracking directly with Indian Payroll.";
    subtitle = "Stop copying attendance spreadsheets to payroll. Calculate LOP, overtime, and statutory compliance deductions automatically with zero manual entry.";
    focusModule = "payroll"; // default to payroll preview
  }

  // Interactive dashboard state
  const [activeTab, setActiveTab] = useState<ModuleKey>(focusModule === "complete" ? "payroll" : focusModule);
  // Calculator states for Payroll tab
  const [basicSalary, setBasicSalary] = useState(60000);
  const [metroCity, setMetroCity] = useState(true);

  // Math for payroll calculator inside dashboard
  const pfEmployee = Math.min(basicSalary * 0.12, 1800);
  const pfEmployer = Math.min(basicSalary * 0.12, 1800);
  const calculatedTds = Math.round(basicSalary * 0.08); // rough approximation
  const takeHome = basicSalary - pfEmployee - calculatedTds;

  // Roster states for Attendance tab
  const [shiftFilter, setShiftFilter] = useState<"all" | "morning" | "night">("all");

  return (
    <section className="relative pt-6 pb-12 md:pt-10 md:pb-16 overflow-hidden grid-bg transition-colors duration-250">
      {/* Light subtle gradients */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[300px] bg-[radial-gradient(ellipse_at_top,rgba(29,78,216,0.05),transparent_60%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-4xl mx-auto mb-8">
          {/* Tag */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full border border-border-muted bg-card text-[11px] font-semibold text-foreground shadow-xs mb-3"
          >
            <ShieldCheck className="w-3 h-3 text-primary" />
            <span>ISO 27001 Certified • SOC2 Type II Compliant</span>
          </motion.div>

          {/* Heading */}
          <motion.h1
            key={headline}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-foreground leading-[1.15] mb-3"
          >
            {headline}
          </motion.h1>

          {/* Subtitle */}
          <SplitText
            text={subtitle}
            className="text-base sm:text-lg md:text-xl lg:text-2xl font-medium md:font-semibold text-center text-text-muted leading-relaxed mb-6 md:mb-8"
            delay={50}
            duration={1.25}
            ease="power3.out"
            splitType="chars"
            from={{ opacity: 0, y: 40 }}
            to={{ opacity: 1, y: 0 }}
            threshold={0.1}
            rootMargin="-100px"
            textAlign="center"
            onLetterAnimationComplete={handleAnimationComplete}
            showCallback
          />


          {/* Actions */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-3"
          >
            <a
              href="#demo"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-6 py-3 rounded-xl bg-primary text-white font-bold hover:bg-primary-hover hover:scale-[1.01] transition-all shadow-md shadow-primary/20 group cursor-pointer text-xs md:text-sm"
            >
              Configure Custom Sandbox
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </a>
            <a
              href="#challenges"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-6 py-3 rounded-xl border border-border-muted bg-card text-foreground font-bold hover:bg-background hover:scale-[1.01] transition-all shadow-xs cursor-pointer text-xs md:text-sm"
            >
              <Play className="w-3.5 h-3.5 text-text-muted fill-current" />
              Analyze Penalties Avoided
            </a>
          </motion.div>
        </div>

        {/* Dashboard Preview / Visual Focus */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="relative max-w-5xl mx-auto border border-border-muted rounded-2xl bg-card p-1.5 md:p-2 shadow-2xl dashboard-shadow overflow-hidden transition-all duration-250"
        >
          {/* Header Controls of Dashboard */}
          <div className="flex flex-col sm:flex-row flex-wrap items-center justify-between gap-3 px-3 py-2 border-b border-border-muted bg-card rounded-t-xl">
            <div className="flex items-center gap-1.5 w-full sm:w-auto justify-center sm:justify-start">
              <span className="w-2.5 h-2.5 rounded-full bg-border-muted"></span>
              <span className="w-2.5 h-2.5 rounded-full bg-border-muted"></span>
              <span className="w-2.5 h-2.5 rounded-full bg-border-muted"></span>
              <span className="text-[10px] font-bold text-text-muted ml-2 font-mono">A4Tool Portal v4.2</span>
            </div>

            {/* Interactive Module Tabs */}
            <div className="flex flex-wrap items-center justify-center gap-1 bg-background p-1 rounded-lg border border-border-muted w-full sm:w-auto">
              {[
                { key: "payroll", label: "Payroll", icon: CreditCard },
                { key: "attendance", label: "Attendance", icon: Clock },
                { key: "recruitment", label: "Onboarding", icon: UserCheck },
                { key: "assets", label: "Asset Tracker", icon: Laptop },
              ].map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.key}
                    onClick={() => setActiveTab(tab.key as ModuleKey)}
                    className={`flex items-center justify-center gap-1.5 px-2 py-1.5 sm:px-2.5 sm:py-1 rounded-md text-[10px] sm:text-[11px] font-bold transition-all cursor-pointer flex-1 min-w-[45%] sm:flex-none sm:min-w-0 ${activeTab === tab.key
                      ? "bg-card text-foreground shadow-sm"
                      : "text-text-muted hover:text-foreground"
                      }`}
                  >
                    <Icon className="w-3 h-3" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Interactive Workspace Area */}
          <div className="bg-card rounded-b-xl min-h-[290px] p-3 md:p-5 overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
              >
                {activeTab === "payroll" && (
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                    {/* Payroll Calculator Side */}
                    <div className="lg:col-span-4 border border-border-muted rounded-xl p-3 bg-background">
                      <div className="flex items-center gap-1.5 mb-3">
                        <Percent className="w-3.5 h-3.5 text-primary" />
                        <span className="text-xs font-bold text-foreground">Salary structure calculator</span>
                      </div>
                      <div className="space-y-3">
                        <div>
                          <label className="block text-[10px] font-bold text-text-muted mb-1">
                            MONTHLY BASIC (₹{basicSalary.toLocaleString()})
                          </label>
                          <input
                            type="range"
                            min="20000"
                            max="180000"
                            step="5000"
                            value={basicSalary}
                            onChange={(e) => setBasicSalary(Number(e.target.value))}
                            className="w-full h-1 bg-border-muted rounded-lg appearance-none cursor-pointer accent-primary"
                          />
                          <div className="flex justify-between text-[9px] text-text-muted mt-0.5">
                            <span>₹20k</span>
                            <span>₹100k</span>
                            <span>₹180k</span>
                          </div>
                        </div>

                        <div className="flex items-center justify-between p-2 rounded-lg border border-border-muted bg-card">
                          <span className="text-[11px] font-bold text-foreground">Metro City HRA</span>
                          <button
                            onClick={() => setMetroCity(!metroCity)}
                            className={`w-8 h-4 rounded-full p-0.5 transition-colors cursor-pointer ${metroCity ? "bg-primary" : "bg-border-muted"}`}
                          >
                            <div className={`w-3 h-3 rounded-full bg-white transition-transform ${metroCity ? "translate-x-4" : ""}`} />
                          </button>
                        </div>

                        <div className="text-[10px] text-amber-700 dark:text-amber-400 bg-amber-500/5 border border-amber-500/10 p-2 rounded-lg flex items-start gap-1">
                          <AlertCircle className="w-3 h-3 text-amber-500 shrink-0 mt-0.5" />
                          <span>EPFO Contribution of ₹{pfEmployer.toLocaleString()} matched.</span>
                        </div>
                      </div>
                    </div>

                    {/* Payroll Output Details */}
                    <div className="lg:col-span-8 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between mb-3">
                          <div>
                            <h4 className="text-[11px] font-bold text-text-muted uppercase tracking-wide">Dynamic Payroll Breakup</h4>
                            <p className="text-[10px] text-text-muted">EPF Act & Income Tax compliant structure</p>
                          </div>
                          <span className="text-[10px] font-semibold px-2 py-0.5 bg-emerald-500/10 text-emerald-500 border border-emerald-500/25 rounded">
                            FY 2026-27 Ready
                          </span>
                        </div>

                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 mb-4">
                          <div className="border border-border-muted p-2 rounded-lg bg-background">
                            <span className="text-[9px] font-bold text-text-muted uppercase">Gross CTC</span>
                            <div className="text-base font-bold text-foreground">₹{(basicSalary + pfEmployer).toLocaleString()}</div>
                          </div>
                          <div className="border border-border-muted p-2 rounded-lg bg-background">
                            <span className="text-[9px] font-bold text-text-muted uppercase">PF Contribution</span>
                            <div className="text-base font-bold text-foreground">₹{pfEmployee.toLocaleString()}</div>
                          </div>
                          <div className="border border-border-muted p-2 rounded-lg bg-background">
                            <span className="text-[9px] font-bold text-text-muted uppercase">Est. TDS</span>
                            <div className="text-base font-bold text-foreground">₹{calculatedTds.toLocaleString()}</div>
                          </div>
                        </div>

                        <div className="border border-border-muted rounded-xl p-3 bg-foreground text-background flex items-center justify-between shadow-xs">
                          <div>
                            <span className="text-[11px] text-background/80 font-bold uppercase tracking-wider">Estimated Net Take-Home</span>
                            <p className="text-[10px] text-background/60 mt-0.5">Post statutory deductions & PF</p>
                          </div>
                          <div className="text-right">
                            <span className="text-xl md:text-2xl font-black text-background">₹{takeHome.toLocaleString()}</span>
                            <span className="text-[10px] text-background/80 block">/ month</span>
                          </div>
                        </div>
                      </div>

                      <div className="mt-3 pt-3 border-t border-border-muted flex flex-wrap items-center justify-between text-[11px] text-text-muted gap-2">
                        <span className="flex items-center gap-1"><CheckCircle2 className="w-3 h-3 text-emerald-500" /> Automated compliance filings</span>
                        <span className="flex items-center gap-1"><CheckCircle2 className="w-3 h-3 text-emerald-500" /> Direct Bank APIs Payouts</span>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === "attendance" && (
                  <div className="space-y-4">
                    {/* Roster & Tracking metrics */}
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <h4 className="text-xs font-bold text-foreground">Real-time Shift Roster & Tracking</h4>
                        <p className="text-[10px] text-text-muted">Live feed from Bangalore Office Biometric & Mobile Geofence</p>
                      </div>
                      <div className="flex items-center gap-1 bg-background p-0.5 rounded-lg border border-border-muted text-[10px]">
                        <button
                          onClick={() => setShiftFilter("all")}
                          className={`px-2 py-0.5 rounded font-bold cursor-pointer ${shiftFilter === "all" ? "bg-card text-foreground shadow-xs" : "text-text-muted"}`}
                        >
                          All
                        </button>
                        <button
                          onClick={() => setShiftFilter("morning")}
                          className={`px-2 py-0.5 rounded font-bold cursor-pointer ${shiftFilter === "morning" ? "bg-card text-foreground shadow-xs" : "text-text-muted"}`}
                        >
                          Morning
                        </button>
                        <button
                          onClick={() => setShiftFilter("night")}
                          className={`px-2 py-0.5 rounded font-bold cursor-pointer ${shiftFilter === "night" ? "bg-card text-foreground shadow-xs" : "text-text-muted"}`}
                        >
                          Night
                        </button>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      {[
                        { title: "Active on Field", val: "148 / 152", sub: "97% Present", color: "text-emerald-500" },
                        { title: "Late Check-ins", val: "4 Employees", sub: "Within grace window", color: "text-amber-500" },
                        { title: "Geofence Violations", val: "0 Cases", sub: "Verified", color: "text-foreground" },
                      ].map((stat, i) => (
                        <div key={i} className="border border-border-muted p-2.5 rounded-xl bg-background">
                          <span className="text-[9px] font-bold text-text-muted uppercase tracking-wide">{stat.title}</span>
                          <div className={`text-base font-bold mt-0.5 ${stat.color}`}>{stat.val}</div>
                          <div className="text-[10px] text-text-muted mt-0.5">{stat.sub}</div>
                        </div>
                      ))}
                    </div>

                    {/* Shift Schedule Board */}
                    <div className="border border-border-muted rounded-xl overflow-x-auto text-[11px]">
                      <div className="min-w-[500px]">
                        <div className="grid grid-cols-4 bg-background p-2 font-bold border-b border-border-muted text-text-muted">
                          <div>Employee</div>
                          <div>Shift Timings</div>
                          <div>Status</div>
                          <div>Location Mode</div>
                        </div>
                        <div className="divide-y divide-border-muted">
                          {[
                            { name: "Aditya Sharma", shift: "Morning (09:00 - 18:00)", status: "On Time", mode: "Office Biometrics", shiftKey: "morning" },
                            { name: "Pooja Hegde", shift: "Morning (09:00 - 18:00)", status: "Late (12 mins)", mode: "Mobile GPS Geofence", shiftKey: "morning" },
                          ]
                            .filter(item => shiftFilter === "all" || item.shiftKey === shiftFilter)
                            .map((row, i) => (
                              <div key={i} className="grid grid-cols-4 p-2 items-center">
                                <div className="font-semibold text-foreground">{row.name}</div>
                                <div className="text-text-muted">{row.shift}</div>
                                <div>
                                  <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold ${row.status === "On Time" ? "bg-emerald-500/10 text-emerald-500" : "bg-amber-500/10 text-amber-500"
                                    }`}>
                                    {row.status}
                                  </span>
                                </div>
                                <div className="text-text-muted">{row.mode}</div>
                              </div>
                            ))}
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === "recruitment" && (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="text-xs font-bold text-foreground">Recruitment Funnel & Automated Onboarding</h4>
                        <p className="text-[10px] text-text-muted">Track candidates from screening to statutory Form 11 generation</p>
                      </div>
                      <span className="text-[10px] font-semibold px-2 py-0.5 bg-primary/10 text-primary border border-primary/20 rounded">
                        14 Active Openings
                      </span>
                    </div>

                    {/* Candidate Kanban Board */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      {[
                        { title: "Selected Candidates (4)", name: "Kunal Kapoor", role: "SDE-3", task: "Offer Letter Released", statusColor: "border-primary/20 bg-primary/5 text-primary" },
                        { title: "Document Sign (2)", name: "Meera Sen", role: "HR Generalist", task: "Aadhaar eSign Pending", statusColor: "border-amber-500/20 bg-amber-500/5 text-amber-500" },
                        { title: "Ready for Day-1 (3)", name: "Rohan Das", role: "Product Manager", task: "Assets Assigned • PF verified", statusColor: "border-emerald-500/20 bg-emerald-500/5 text-emerald-500" },
                      ].map((col, idx) => (
                        <div key={idx} className="border border-border-muted rounded-xl p-2 bg-background">
                          <div className="text-[9px] font-bold text-text-muted mb-2">{col.title}</div>
                          <div className="bg-card border border-border-muted rounded-lg p-2.5 shadow-xs">
                            <div className="font-semibold text-foreground text-xs">{col.name}</div>
                            <div className="text-[10px] text-text-muted mt-0.5">{col.role}</div>
                            <div className={`mt-2 border text-[10px] font-bold py-0.5 px-1.5 rounded-md ${col.statusColor}`}>
                              {col.task}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {activeTab === "assets" && (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="text-xs font-bold text-foreground">IT Asset Inventory & Provisioning</h4>
                        <p className="text-[10px] text-text-muted">Automatically map serial numbers to employee codes and manage returns during FNF</p>
                      </div>
                      <button className="text-[10px] font-semibold text-primary hover:text-primary-hover flex items-center gap-0.5 cursor-pointer">
                        <Download className="w-3 h-3" /> Export Asset Ledger
                      </button>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                      {[
                        { label: "Total Assets", val: "384" },
                        { label: "Assigned", val: "310" },
                        { label: "In Stock", val: "68" },
                        { label: "Under Repair", val: "6" },
                      ].map((stat, i) => (
                        <div key={i} className="border border-border-muted p-2 rounded-lg bg-background">
                          <span className="text-[9px] font-bold text-text-muted uppercase">{stat.label}</span>
                          <div className="text-base font-bold text-foreground mt-0.5">{stat.val}</div>
                        </div>
                      ))}
                    </div>

                    {/* Asset logs */}
                    <div className="border border-border-muted rounded-xl overflow-x-auto text-[11px]">
                      <div className="min-w-[500px]">
                        <div className="grid grid-cols-4 bg-background p-2 font-bold border-b border-border-muted text-text-muted">
                          <div>Asset Serial</div>
                          <div>Category</div>
                          <div>Assigned To</div>
                          <div>Onboarding Date</div>
                        </div>
                        <div className="divide-y divide-border-muted">
                          {[
                            { serial: "SL-MCB-0284", cat: "MacBook Pro M3", owner: "Amit Verma (Eng)", date: "Jun 12, 2026" },
                            { serial: "SL-HD-9082", cat: "Dell UltraSharp 27\"", owner: "Sneha Nair (Design)", date: "May 28, 2026" },
                          ].map((row, i) => (
                            <div key={i} className="grid grid-cols-4 p-2 items-center">
                              <div className="font-semibold text-primary">{row.serial}</div>
                              <div className="text-foreground">{row.cat}</div>
                              <div className="text-foreground font-semibold">{row.owner}</div>
                              <div className="text-text-muted">{row.date}</div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>

        {/* Inline Trust Indicators (moved to footer of the fold to save space) */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.25 }}
          className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-[10px] font-bold text-text-muted uppercase tracking-wider"
        >
          <span className="text-center w-full sm:w-auto">Trusted by 400+ Indian fast-growth firms:</span>
          <div className="flex flex-wrap justify-center items-center gap-3 sm:gap-4 opacity-75">
            <span className="font-extrabold text-xs tracking-wider text-foreground">PAYTM</span>
            <span className="font-extrabold text-xs tracking-wider text-foreground">RAZORPAY</span>
            <span className="font-extrabold text-xs tracking-wider text-foreground">SPINNY</span>
            <span className="font-extrabold text-xs tracking-wider text-foreground">ZEPTO</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
