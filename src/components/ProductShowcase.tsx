"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  CreditCard,
  Clock,
  ShieldCheck,
  Laptop,
  Check,
  TrendingUp,
  Download,
  Filter,
  Plus,
  Search,
  Settings,
  AlertCircle,
  Target,
  UserPlus,
  Receipt,
  LogOut,
  Star,
  Lock,
  FileCheck2,
  ClipboardList,
} from "lucide-react";

type ModuleType =
  | "payroll"
  | "performance"
  | "attendance"
  | "recruitment"
  | "assets"
  | "billing"
  | "offboarding"
  | "security";

export default function ProductShowcase({ initialTab }: { initialTab?: string }) {
  const validTab = (initialTab && ["payroll", "performance", "attendance", "recruitment", "assets", "billing", "offboarding", "security"].includes(initialTab))
    ? initialTab as ModuleType
    : "payroll";
  const [activeTab, setActiveTab] = useState<ModuleType>(validTab);

  const tabs = [
    { id: "payroll", label: "Payroll Management", icon: CreditCard, subtitle: "1-Click Statutory Payroll" },
    { id: "performance", label: "Performance & Growth", icon: Target, subtitle: "Goals, Reviews & Feedback" },
    { id: "attendance", label: "Time Tracking & Attendance", icon: Clock, subtitle: "Biometric & Geofenced Sync" },
    { id: "recruitment", label: "Recruitment & Onboarding", icon: UserPlus, subtitle: "Hiring Pipeline & Day-1 Setup" },
    { id: "assets", label: "Asset Management", icon: Laptop, subtitle: "Hardware & SaaS Control" },
    { id: "billing", label: "Billing & Payments", icon: Receipt, subtitle: "Invoices & Subscription" },
    { id: "offboarding", label: "Offboarding & F&F", icon: LogOut, subtitle: "Exit Workflow & Settlement" },
    { id: "security", label: "Data Security & Compliance", icon: ShieldCheck, subtitle: "PF, ESIC, TDS & Access Control" },
  ] as const;

  return (
    <section id="showcase" className="py-16 md:py-24 bg-[#E8F3FC] dark:bg-slate-900/50 overflow-hidden relative transition-colors duration-250">
      {/* Background decoration */}
      <div className="absolute top-0 right-1/4 w-[400px] h-[400px] bg-[radial-gradient(circle_at_center,rgba(29,78,216,0.035),transparent_60%)] pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-[400px] h-[400px] bg-[radial-gradient(circle_at_center,rgba(29,78,216,0.025),transparent_60%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold text-[#0A66C2] dark:text-blue-400 uppercase tracking-widest bg-blue-50 dark:bg-blue-500/10 border border-blue-100 dark:border-blue-500/20 px-3 py-1 rounded-full">
            Product Walkthrough
          </span>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-gray-900 dark:text-white mt-4 mb-4">
            Designed for Operators. Loved by Finance.
          </h2>
          <p className="text-base md:text-lg text-gray-600 dark:text-slate-400">
            One platform, the entire employee lifecycle. Switch between payroll, performance, attendance,
            hiring, assets, billing, offboarding, and compliance instantly.
          </p>
        </div>

        {/* Modular Navigation Tabs */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2 lg:gap-3 mb-8 md:mb-12">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = tab.id === activeTab;

            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as ModuleType)}
                className={`flex flex-col lg:flex-row items-center lg:items-start text-center lg:text-left gap-2 p-3 rounded-xl border text-[11px] md:text-sm font-bold transition-all cursor-pointer h-full ${isActive
                    ? "bg-[#0A66C2] text-white border-transparent shadow-md"
                    : "border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-gray-500 dark:text-slate-400 hover:border-gray-300 dark:hover:border-slate-500 hover:text-gray-900 dark:hover:text-white"
                  }`}
              >
                <Icon className="w-5 h-5 shrink-0" />
                <div>
                  <div className="font-bold leading-tight">{tab.label}</div>
                  <div className={`text-[9px] lg:text-[10px] mt-1 font-medium ${isActive ? "text-blue-100 font-extrabold" : "text-gray-400 dark:text-slate-500"}`}>
                    {tab.subtitle}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* High Fidelity Screen Mockup */}
        <div className="max-w-6xl mx-auto border border-gray-100 dark:border-slate-700 rounded-[2rem] bg-white dark:bg-slate-800 p-2 md:p-4 shadow-2xl relative">

          {/* Top Bar of the Mock Window */}
          <div className="flex items-center justify-between border-b border-border-muted pb-3 mb-4 text-xs text-text-muted gap-2">
            <div className="flex items-center gap-1.5 overflow-hidden">
              <span className="w-3 h-3 shrink-0 rounded-full bg-border-muted"></span>
              <span className="w-3 h-3 shrink-0 rounded-full bg-border-muted"></span>
              <span className="w-3 h-3 shrink-0 rounded-full bg-border-muted"></span>
              <span className="ml-2 font-mono text-[11px] text-text-muted/80 truncate">https://console.a4tool.com/workspace/hrms</span>
            </div>
            <div className="flex items-center gap-2 md:gap-3 shrink-0">
              <span className="px-2 py-0.5 rounded bg-background border border-border-muted text-[10px] text-text-muted font-semibold">
                Enterprise Plan
              </span>
              <Settings className="w-3.5 h-3.5" />
            </div>
          </div>

          {/* Tab Screen Content Wrapper */}
          <div className="min-h-[440px] md:min-h-[480px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.25 }}
                className="w-full h-full text-text-muted"
              >
                {activeTab === "payroll" && <PayrollShowcase />}
                {activeTab === "performance" && <PerformanceShowcase />}
                {activeTab === "attendance" && <AttendanceShowcase />}
                {activeTab === "recruitment" && <RecruitmentShowcase />}
                {activeTab === "assets" && <AssetsShowcase />}
                {activeTab === "billing" && <BillingShowcase />}
                {activeTab === "offboarding" && <OffboardingShowcase />}
                {activeTab === "security" && <SecurityShowcase />}
              </motion.div>
            </AnimatePresence>
          </div>

        </div>

      </div>
    </section>
  );
}

/* ============================================================================
   PAYROLL SHOWCASE COMPONENT
   ============================================================================ */
function PayrollShowcase() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 p-2 md:p-4">
      {/* Sidebar stats inside mockup */}
      <div className="lg:col-span-4 space-y-4">
        <div>
          <span className="text-[10px] font-bold text-text-muted uppercase tracking-wider block">Payroll Cycle</span>
          <h3 className="text-xl font-bold text-foreground mt-0.5">June 2026</h3>
          <p className="text-xs text-text-muted">Salary payouts scheduled for 30th Jun</p>
        </div>

        <div className="h-px bg-border-muted" />

        <div className="space-y-3">
          <div className="p-3 bg-background rounded-xl border border-border-muted">
            <span className="text-[10px] text-text-muted font-bold uppercase block">Total Net Payout</span>
            <div className="text-lg font-bold text-foreground mt-1">₹72,42,850</div>
            <div className="text-[10px] text-emerald-500 mt-1 flex items-center gap-1">
              <TrendingUp className="w-3 h-3" /> Fully Funded in Escrow
            </div>
          </div>

          <div className="p-3 bg-background rounded-xl border border-border-muted">
            <span className="text-[10px] text-text-muted font-bold uppercase block">Employee Count</span>
            <div className="text-lg font-bold text-foreground mt-1">182 Active</div>
            <div className="text-[10px] text-text-muted mt-1">0 LOP holds for this run</div>
          </div>
        </div>

        <div className="p-3.5 bg-primary/5 border border-primary/10 rounded-xl">
          <h4 className="text-xs font-bold text-primary">1-Click Bank API Payout</h4>
          <p className="text-[11px] text-text-muted mt-1 leading-relaxed">
            Connected via direct API integration with ICICI Bank & HDFC Bank. Salaries credit to employee accounts instantly.
          </p>
        </div>
      </div>

      {/* Main Board inside mockup */}
      <div className="lg:col-span-8 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-text-muted">Disbursement Status:</span>
            <span className="px-2 py-0.5 bg-amber-500/10 text-amber-500 border border-amber-500/20 rounded text-[10px] font-bold">
              Pending Finance Approval
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button className="px-2.5 py-1 bg-background hover:bg-card text-[11px] font-bold rounded border border-border-muted flex items-center gap-1.5 cursor-pointer">
              <Filter className="w-3 h-3" /> Filter
            </button>
            <button className="px-3 py-1 bg-primary hover:bg-primary-hover text-white text-[11px] font-bold rounded flex items-center gap-1.5 cursor-pointer">
              Run Salary Register
            </button>
          </div>
        </div>

        <div className="border border-border-muted rounded-xl overflow-x-auto text-xs bg-card">
          <div className="min-w-[700px]">
            <div className="grid grid-cols-5 bg-background p-3 font-bold text-text-muted border-b border-border-muted">
              <div>Employee ID & Name</div>
              <div>Department</div>
              <div>Monthly CTC</div>
              <div>Deductions (TDS/PF)</div>
              <div className="text-right">Net Payout</div>
            </div>
            <div className="divide-y divide-border-muted">
              {[
                { id: "EMP-042", name: "Aarav Mehta", dept: "Engineering", ctc: "₹1,20,000", ded: "₹18,400", net: "₹1,01,600" },
                { id: "EMP-089", name: "Dia Sen", dept: "Product Mgmt", ctc: "₹95,000", ded: "₹11,200", net: "₹83,800" },
                { id: "EMP-104", name: "Kabir Roy", dept: "Customer Success", ctc: "₹65,000", ded: "₹6,800", net: "₹58,200" },
                { id: "EMP-173", name: "Priya Nair", dept: "Marketing", ctc: "₹50,000", ded: "₹5,400", net: "₹44,600" },
              ].map((emp) => (
                <div key={emp.id} className="grid grid-cols-5 p-3 items-center hover:bg-background/50">
                  <div>
                    <div className="font-semibold text-foreground">{emp.name}</div>
                    <div className="text-[10px] text-text-muted">{emp.id}</div>
                  </div>
                  <div className="text-text-muted">{emp.dept}</div>
                  <div className="text-foreground font-mono">{emp.ctc}</div>
                  <div className="text-red-500 font-mono">{emp.ded}</div>
                  <div className="text-right text-emerald-500 font-bold font-mono">{emp.net}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="flex justify-between items-center bg-background p-3 rounded-lg border border-border-muted text-xs">
          <span className="text-text-muted">All structures verified against the new Indian Tax Regime (2026 rules).</span>
          <button className="text-primary font-bold hover:underline flex items-center gap-1 cursor-pointer">
            <Download className="w-3.5 h-3.5" /> Export Form 16 Logs
          </button>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   PERFORMANCE & GROWTH SHOWCASE COMPONENT
   ============================================================================ */
function PerformanceShowcase() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 p-2 md:p-4">
      {/* Left review cycle summary */}
      <div className="lg:col-span-4 space-y-4">
        <div>
          <span className="text-[10px] font-bold text-text-muted uppercase tracking-wider block">Review Cycle</span>
          <h3 className="text-xl font-bold text-foreground mt-0.5">H1 2026 Appraisal</h3>
          <p className="text-xs text-text-muted">Self-review window closes 25 Jun</p>
        </div>

        <div className="h-px bg-border-muted" />

        <div className="space-y-3">
          <div className="p-3 bg-background rounded-xl border border-border-muted">
            <span className="text-[10px] text-text-muted font-bold uppercase block">Goals On Track</span>
            <div className="text-lg font-bold text-foreground mt-1">86%</div>
            <div className="text-[10px] text-emerald-500 mt-1 flex items-center gap-1">
              <TrendingUp className="w-3 h-3" /> Up 6 pts vs last quarter
            </div>
          </div>

          <div className="p-3 bg-background rounded-xl border border-border-muted">
            <span className="text-[10px] text-text-muted font-bold uppercase block">360° Feedback Collected</span>
            <div className="text-lg font-bold text-foreground mt-1">148 / 182</div>
            <div className="text-[10px] text-text-muted mt-1">34 pending manager sign-off</div>
          </div>
        </div>

        <div className="p-3.5 bg-primary/5 border border-primary/10 rounded-xl">
          <h4 className="text-xs font-bold text-primary">Continuous Feedback</h4>
          <p className="text-[11px] text-text-muted mt-1 leading-relaxed">
            Managers and peers can log praise or coaching notes anytime, auto-linked to the relevant OKR at review time.
          </p>
        </div>
      </div>

      {/* Main OKR / review board */}
      <div className="lg:col-span-8 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-text-muted">Cycle Status:</span>
            <span className="px-2 py-0.5 bg-primary/10 text-primary border border-primary/20 rounded text-[10px] font-bold">
              Self-Review In Progress
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button className="px-2.5 py-1 bg-background hover:bg-card text-[11px] font-bold rounded border border-border-muted flex items-center gap-1.5 cursor-pointer">
              <Filter className="w-3 h-3" /> Filter
            </button>
            <button className="px-3 py-1 bg-primary hover:bg-primary-hover text-white text-[11px] font-bold rounded flex items-center gap-1.5 cursor-pointer">
              Send Reminders
            </button>
          </div>
        </div>

        <div className="border border-border-muted rounded-xl overflow-x-auto text-xs bg-card">
          <div className="min-w-[700px]">
            <div className="grid grid-cols-5 bg-background p-3 font-bold text-text-muted border-b border-border-muted">
              <div>Employee</div>
              <div>Key Goal</div>
              <div>Progress</div>
              <div>Manager Rating</div>
              <div className="text-right">Review Status</div>
            </div>
            <div className="divide-y divide-border-muted">
              {[
                { name: "Aarav Mehta", goal: "Ship v2 billing engine", progress: "92%", rating: "4.6 / 5", status: "Complete", color: "text-emerald-500 bg-emerald-500/10" },
                { name: "Dia Sen", goal: "Reduce churn by 8%", progress: "70%", rating: "4.1 / 5", status: "In Review", color: "text-primary bg-primary/10" },
                { name: "Kabir Roy", goal: "CSAT above 92%", progress: "88%", rating: "Pending", status: "Awaiting Manager", color: "text-amber-500 bg-amber-500/10" },
                { name: "Priya Nair", goal: "Launch Q2 campaign", progress: "55%", rating: "Pending", status: "Self-Review Due", color: "text-amber-500 bg-amber-500/10" },
              ].map((row, i) => (
                <div key={i} className="grid grid-cols-5 p-3 items-center hover:bg-background/50">
                  <div className="font-semibold text-foreground">{row.name}</div>
                  <div className="text-text-muted">{row.goal}</div>
                  <div className="text-foreground font-mono">{row.progress}</div>
                  <div className="text-text-muted flex items-center gap-1">
                    {row.rating !== "Pending" && <Star className="w-3 h-3 text-amber-500" />} {row.rating}
                  </div>
                  <div className="text-right">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${row.color}`}>{row.status}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="p-3 bg-background rounded-lg border border-border-muted text-xs text-text-muted">
          Calibration meeting for Engineering & Product scheduled for 28 Jun, auto-synced to reviewer calendars.
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   ATTENDANCE SHOWCASE COMPONENT
   ============================================================================ */
function AttendanceShowcase() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 p-2 md:p-4">
      {/* Left Sidebar control */}
      <div className="lg:col-span-4 space-y-4">
        <div>
          <span className="text-[10px] font-bold text-text-muted uppercase tracking-wider block">Today's Summary</span>
          <h3 className="text-xl font-bold text-foreground mt-0.5">22 Jun 2026</h3>
          <p className="text-xs text-text-muted">Last synchronized 3 minutes ago</p>
        </div>

        <div className="h-px bg-border-muted" />

        <div className="grid grid-cols-2 gap-2 text-center text-xs">
          <div className="p-3 bg-background rounded-xl border border-border-muted">
            <span className="text-[10px] text-text-muted font-bold uppercase block">Present</span>
            <div className="text-lg font-bold text-emerald-500 mt-1">96.8%</div>
          </div>
          <div className="p-3 bg-background rounded-xl border border-border-muted">
            <span className="text-[10px] text-text-muted font-bold uppercase block">On Leave</span>
            <div className="text-lg font-bold text-text-muted mt-1">6 Employees</div>
          </div>
        </div>

        <div className="p-3 bg-background rounded-xl border border-border-muted space-y-2 text-xs">
          <span className="text-[10px] text-text-muted font-bold uppercase block">Geofence Status</span>
          <div className="flex justify-between items-center">
            <span className="text-text-muted">Mobile Check-ins</span>
            <span className="text-foreground font-bold">Enabled</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-text-muted">Radius Limit</span>
            <span className="text-foreground font-mono">150 Meters</span>
          </div>
        </div>
      </div>

      {/* Main Shift Schedule Board */}
      <div className="lg:col-span-8 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs">
            <span className="text-text-muted">Biometric integration:</span>
            <span className="px-2 py-0.5 bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 rounded text-[10px] font-bold">
              4 Devices Connected
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button className="px-3 py-1 bg-background hover:bg-card text-[11px] font-bold rounded border border-border-muted flex items-center gap-1 cursor-pointer">
              <Clock className="w-3.5 h-3.5" /> Shift Roster Planner
            </button>
          </div>
        </div>

        <div className="border border-border-muted rounded-xl overflow-x-auto text-xs bg-card">
          <div className="min-w-[650px]">
            <div className="grid grid-cols-5 bg-background p-3 font-bold text-text-muted border-b border-border-muted">
              <div>Employee</div>
              <div>Punch In</div>
              <div>Punch Out</div>
              <div>Status</div>
              <div className="text-right">LOP Action</div>
            </div>
            <div className="divide-y divide-border-muted">
              {[
                { name: "Varun Verma", in: "09:02 AM", out: "06:05 PM", status: "On Time", action: "None", statusColor: "bg-emerald-500/10 text-emerald-500" },
                { name: "Renu Bala", in: "09:34 AM", out: "06:00 PM", status: "Late In", action: "0.5 LOP Warning", statusColor: "bg-amber-500/10 text-amber-500" },
                { name: "Suresh Gupta", in: "--:--", out: "--:--", status: "Absent", action: "1.0 LOP Deduct", statusColor: "bg-red-500/10 text-red-500" },
                { name: "Ishaan Dev", in: "08:58 AM", out: "06:12 PM", status: "On Time", action: "None", statusColor: "bg-emerald-500/10 text-emerald-500" },
              ].map((row, i) => (
                <div key={i} className="grid grid-cols-5 p-3 items-center hover:bg-background/50">
                  <div className="font-semibold text-foreground">{row.name}</div>
                  <div className="text-text-muted font-mono">{row.in}</div>
                  <div className="text-text-muted font-mono">{row.out}</div>
                  <div>
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${row.statusColor}`}>
                      {row.status}
                    </span>
                  </div>
                  <div className="text-right text-foreground font-semibold">{row.action}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="p-3 bg-amber-500/5 border border-amber-500/15 rounded-lg flex items-start gap-2.5 text-xs text-text-muted">
          <AlertCircle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
          <span>Note: LOP actions are automatically queued. They will be reconciled inside the upcoming June Payroll register run.</span>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   RECRUITMENT & ONBOARDING SHOWCASE COMPONENT
   ============================================================================ */
function RecruitmentShowcase() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 p-2 md:p-4">
      {/* Left pipeline summary */}
      <div className="lg:col-span-4 space-y-4">
        <div>
          <span className="text-[10px] font-bold text-text-muted uppercase tracking-wider block">Hiring Pipeline</span>
          <h3 className="text-xl font-bold text-foreground mt-0.5">12 Open Roles</h3>
          <p className="text-xs text-text-muted">3 offers rolled out this week</p>
        </div>

        <div className="h-px bg-border-muted" />

        <div className="space-y-2 text-xs">
          <div className="p-3 bg-background rounded-xl border border-border-muted flex justify-between items-center">
            <div>
              <div className="font-semibold text-foreground">Ananya Sharma</div>
              <div className="text-[10px] text-text-muted">Design Team • Day-1 Jun 25</div>
            </div>
            <span className="px-2 py-0.5 bg-amber-500/10 text-amber-500 border border-amber-500/20 rounded text-[9px] font-bold">
              KYC Incomplete
            </span>
          </div>

          <div className="p-3 bg-background rounded-xl border border-border-muted flex justify-between items-center">
            <div>
              <div className="font-semibold text-foreground">Rajesh Khanna</div>
              <div className="text-[10px] text-text-muted">Sales Lead • Day-1 Jul 01</div>
            </div>
            <span className="px-2 py-0.5 bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 rounded text-[9px] font-bold">
              Ready Day 1
            </span>
          </div>
        </div>

        <div className="p-3.5 bg-primary/5 border border-primary/10 rounded-xl">
          <h4 className="text-xs font-bold text-primary">Automated Day-1 Kit</h4>
          <p className="text-[11px] text-text-muted mt-1 leading-relaxed">
            Offer letter, laptop assignment, and email account are auto-provisioned the moment a candidate accepts.
          </p>
        </div>
      </div>

      {/* Main candidate pipeline board */}
      <div className="lg:col-span-8 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="relative w-64">
            <Search className="w-3.5 h-3.5 text-text-muted absolute left-3 top-2.5" />
            <input
              type="text"
              placeholder="Search by candidate or role..."
              className="w-full bg-background border border-border-muted rounded-lg py-1.5 pl-9 pr-4 text-xs text-foreground focus:outline-none focus:border-text-muted"
              readOnly
            />
          </div>
          <button className="px-3 py-1.5 bg-primary hover:bg-primary-hover text-white text-xs font-bold rounded-lg flex items-center gap-1 cursor-pointer">
            <Plus className="w-3.5 h-3.5" /> Add Candidate
          </button>
        </div>

        <div className="border border-border-muted rounded-xl overflow-x-auto text-xs bg-card">
          <div className="min-w-[650px]">
            <div className="grid grid-cols-4 bg-background p-3 font-bold text-text-muted border-b border-border-muted">
              <div>Candidate</div>
              <div>Role Applied</div>
              <div>Stage</div>
              <div className="text-right">Next Step</div>
            </div>
            <div className="divide-y divide-border-muted">
              {[
                { name: "Meera Iyer", role: "Backend Engineer", stage: "Interview R2", color: "text-primary bg-primary/10", next: "Panel scheduled 24 Jun" },
                { name: "Farhan Ali", role: "Sales Executive", stage: "Offer Sent", color: "text-emerald-500 bg-emerald-500/10", next: "Awaiting acceptance" },
                { name: "Neha Kapoor", role: "UI Designer", stage: "Screening", color: "text-amber-500 bg-amber-500/10", next: "Recruiter call pending" },
                { name: "Vikram Joshi", role: "Ops Associate", stage: "Background Check", color: "text-text-muted bg-background", next: "Verification in progress" },
              ].map((row, i) => (
                <div key={i} className="grid grid-cols-4 p-3 items-center hover:bg-background/50">
                  <div className="font-semibold text-foreground">{row.name}</div>
                  <div className="text-text-muted">{row.role}</div>
                  <div>
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${row.color}`}>{row.stage}</span>
                  </div>
                  <div className="text-right text-text-muted">{row.next}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   ASSETS SHOWCASE COMPONENT
   ============================================================================ */
function AssetsShowcase() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 p-2 md:p-4">
      {/* Left Asset Categories */}
      <div className="lg:col-span-4 space-y-4">
        <div>
          <span className="text-[10px] font-bold text-text-muted uppercase tracking-wider block">IT Asset Ledger</span>
          <h3 className="text-xl font-bold text-foreground mt-0.5">Hardware & Licenses</h3>
          <p className="text-xs text-text-muted">Total items tracked in organization</p>
        </div>

        <div className="h-px bg-border-muted" />

        <div className="space-y-2 text-xs">
          <div className="p-3 bg-background rounded-xl border border-border-muted flex justify-between items-center">
            <span className="text-text-muted">MacBook Pros</span>
            <span className="text-foreground font-bold">142 Assigned</span>
          </div>
          <div className="p-3 bg-background rounded-xl border border-border-muted flex justify-between items-center">
            <span className="text-text-muted">Dell Laptops</span>
            <span className="text-foreground font-bold">48 Assigned</span>
          </div>
          <div className="p-3 bg-background rounded-xl border border-border-muted flex justify-between items-center">
            <span className="text-text-muted">Google Workspace Accounts</span>
            <span className="text-emerald-500 font-bold">190 Active</span>
          </div>
        </div>
      </div>

      {/* Main Asset Database */}
      <div className="lg:col-span-8 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
          <span className="text-text-muted">Assigned Assets Inventory:</span>
          <button className="px-3 py-1 bg-background hover:bg-card text-[11px] font-bold rounded border border-border-muted flex items-center gap-1 cursor-pointer">
            <Plus className="w-3.5 h-3.5" /> Log Asset Purchase
          </button>
        </div>

        <div className="border border-border-muted rounded-xl overflow-x-auto text-xs bg-card">
          <div className="min-w-[700px]">
            <div className="grid grid-cols-4 bg-background p-3 font-bold text-text-muted border-b border-border-muted">
              <div>Serial No & Model</div>
              <div>Assigned To</div>
              <div>State</div>
              <div className="text-right">SaaS Access</div>
            </div>
            <div className="divide-y divide-border-muted">
              {[
                { serial: "SN-MB-908A", model: "MacBook Pro M3 Max", owner: "Aditya Roy (Engineering)", state: "Active", access: "Slack, GitHub, AWS" },
                { serial: "SN-DL-809C", model: "Dell Latitude 5440", owner: "Priyanka Roy (Sales)", state: "Active", access: "Slack, Salesforce" },
                { serial: "SN-MB-208B", model: "MacBook Air 15\"", owner: "Meeta Nair (Design)", state: "Exit Pending", access: "Slack, Figma" },
              ].map((row, i) => (
                <div key={i} className="grid grid-cols-4 p-3 items-center hover:bg-background/50">
                  <div>
                    <div className="font-semibold text-foreground">{row.serial}</div>
                    <div className="text-[10px] text-text-muted">{row.model}</div>
                  </div>
                  <div className="text-foreground font-semibold">{row.owner}</div>
                  <div>
                    <span className={`px-2 py-0.5 rounded text-[9px] font-bold ${row.state === "Active" ? "bg-emerald-500/10 text-emerald-500" : "bg-red-500/10 text-red-500 animate-pulse"
                      }`}>
                      {row.state}
                    </span>
                  </div>
                  <div className="text-right text-text-muted font-mono text-[10px]">{row.access}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   BILLING & PAYMENTS SHOWCASE COMPONENT
   ============================================================================ */
function BillingShowcase() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 p-2 md:p-4">
      {/* Left plan summary */}
      <div className="lg:col-span-4 space-y-4">
        <div>
          <span className="text-[10px] font-bold text-text-muted uppercase tracking-wider block">Current Plan</span>
          <h3 className="text-xl font-bold text-foreground mt-0.5">Enterprise · Annual</h3>
          <p className="text-xs text-text-muted">Renews on 01 Jan 2027</p>
        </div>

        <div className="h-px bg-border-muted" />

        <div className="space-y-3">
          <div className="p-3 bg-background rounded-xl border border-border-muted">
            <span className="text-[10px] text-text-muted font-bold uppercase block">Next Invoice</span>
            <div className="text-lg font-bold text-foreground mt-1">₹4,86,000</div>
            <div className="text-[10px] text-text-muted mt-1">Billed for 182 active seats</div>
          </div>

          <div className="p-3 bg-background rounded-xl border border-border-muted">
            <span className="text-[10px] text-text-muted font-bold uppercase block">Payment Method</span>
            <div className="text-lg font-bold text-foreground mt-1">HDFC •••• 4821</div>
            <div className="text-[10px] text-emerald-500 mt-1">Auto-debit enabled</div>
          </div>
        </div>

        <div className="p-3.5 bg-primary/5 border border-primary/10 rounded-xl">
          <h4 className="text-xs font-bold text-primary">GST-Ready Invoicing</h4>
          <p className="text-[11px] text-text-muted mt-1 leading-relaxed">
            Every invoice is generated with GSTIN details pre-filled and pushed straight to your accounting export.
          </p>
        </div>
      </div>

      {/* Main invoice ledger */}
      <div className="lg:col-span-8 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-text-muted">Billing Status:</span>
            <span className="px-2 py-0.5 bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 rounded text-[10px] font-bold">
              No Overdue Invoices
            </span>
          </div>
          <button className="px-2.5 py-1 bg-background hover:bg-card text-[11px] font-bold rounded border border-border-muted flex items-center gap-1.5 cursor-pointer">
            <Download className="w-3 h-3" /> Download GST Invoices
          </button>
        </div>

        <div className="border border-border-muted rounded-xl overflow-x-auto text-xs bg-card">
          <div className="min-w-[650px]">
            <div className="grid grid-cols-4 bg-background p-3 font-bold text-text-muted border-b border-border-muted">
              <div>Invoice</div>
              <div>Billing Period</div>
              <div>Amount</div>
              <div className="text-right">Status</div>
            </div>
            <div className="divide-y divide-border-muted">
              {[
                { inv: "INV-2026-0512", period: "May 2026", amount: "₹4,79,200", status: "Paid", color: "text-emerald-500 bg-emerald-500/10" },
                { inv: "INV-2026-0413", period: "Apr 2026", amount: "₹4,71,600", status: "Paid", color: "text-emerald-500 bg-emerald-500/10" },
                { inv: "INV-2026-0314", period: "Mar 2026", amount: "₹4,68,900", status: "Paid", color: "text-emerald-500 bg-emerald-500/10" },
                { inv: "INV-2026-0611", period: "Jun 2026", amount: "₹4,86,000", status: "Upcoming", color: "text-primary bg-primary/10" },
              ].map((row, i) => (
                <div key={i} className="grid grid-cols-4 p-3 items-center hover:bg-background/50">
                  <div className="font-semibold text-foreground font-mono">{row.inv}</div>
                  <div className="text-text-muted">{row.period}</div>
                  <div className="text-foreground font-mono">{row.amount}</div>
                  <div className="text-right">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${row.color}`}>{row.status}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   OFFBOARDING & F&F SHOWCASE COMPONENT
   ============================================================================ */
function OffboardingShowcase() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 p-2 md:p-4">
      {/* Left exit summary */}
      <div className="lg:col-span-4 space-y-4">
        <div>
          <span className="text-[10px] font-bold text-text-muted uppercase tracking-wider block">Exit Overview</span>
          <h3 className="text-xl font-bold text-foreground mt-0.5">3 Active Exits</h3>
          <p className="text-xs text-text-muted">Avg. clearance time: 6 days</p>
        </div>

        <div className="h-px bg-border-muted" />

        <div className="p-3 bg-background rounded-xl border border-border-muted space-y-2 text-xs">
          <span className="text-[10px] text-text-muted font-bold uppercase block">Clearance Checklist</span>
          <div className="flex justify-between items-center">
            <span className="text-text-muted flex items-center gap-1.5"><Check className="w-3.5 h-3.5 text-emerald-500" /> IT Asset Return</span>
            <span className="text-emerald-500 font-bold">Done</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-text-muted flex items-center gap-1.5"><ClipboardList className="w-3.5 h-3.5 text-amber-500" /> Manager Sign-off</span>
            <span className="text-amber-500 font-bold">Pending</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-text-muted flex items-center gap-1.5"><ClipboardList className="w-3.5 h-3.5 text-amber-500" /> Finance Clearance</span>
            <span className="text-amber-500 font-bold">Pending</span>
          </div>
        </div>

        <div className="p-3.5 bg-primary/5 border border-primary/10 rounded-xl">
          <h4 className="text-xs font-bold text-primary">Auto-Computed F&F</h4>
          <p className="text-[11px] text-text-muted mt-1 leading-relaxed">
            Final settlement factors in unpaid leave encashment, notice pay, and pending deductions automatically.
          </p>
        </div>
      </div>

      {/* Main exit ledger */}
      <div className="lg:col-span-8 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="text-xs font-bold text-text-muted">Full & Final Settlement Queue:</span>
          <button className="px-3 py-1 bg-primary hover:bg-primary-hover text-white text-[11px] font-bold rounded flex items-center gap-1.5 cursor-pointer">
            Run F&F Settlement
          </button>
        </div>

        <div className="border border-border-muted rounded-xl overflow-x-auto text-xs bg-card">
          <div className="min-w-[700px]">
            <div className="grid grid-cols-5 bg-background p-3 font-bold text-text-muted border-b border-border-muted">
              <div>Employee</div>
              <div>Last Working Day</div>
              <div>Leave Encashment</div>
              <div>Deductions</div>
              <div className="text-right">Net Settlement</div>
            </div>
            <div className="divide-y divide-border-muted">
              {[
                { name: "Meeta Nair", lwd: "30 Jun 2026", enc: "₹18,400", ded: "₹4,200", net: "₹1,02,600" },
                { name: "Rohan Kulkarni", lwd: "05 Jul 2026", enc: "₹9,800", ded: "₹2,100", net: "₹64,300" },
                { name: "Simran Bedi", lwd: "12 Jul 2026", enc: "₹22,000", ded: "₹3,500", net: "₹1,18,900" },
              ].map((row, i) => (
                <div key={i} className="grid grid-cols-5 p-3 items-center hover:bg-background/50">
                  <div className="font-semibold text-foreground">{row.name}</div>
                  <div className="text-text-muted">{row.lwd}</div>
                  <div className="text-emerald-500 font-mono">{row.enc}</div>
                  <div className="text-red-500 font-mono">{row.ded}</div>
                  <div className="text-right text-foreground font-bold font-mono">{row.net}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="p-3 bg-background p-3 rounded-lg border border-border-muted text-xs text-text-muted">
          Relieving letters and experience certificates are generated automatically once finance clearance is marked complete.
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   DATA SECURITY & COMPLIANCE SHOWCASE COMPONENT
   ============================================================================ */
function SecurityShowcase() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 p-2 md:p-4">
      {/* Left Compliance Score */}
      <div className="lg:col-span-4 space-y-4">
        <div>
          <span className="text-[10px] font-bold text-text-muted uppercase tracking-wider block">Compliance Score</span>
          <h3 className="text-2xl font-extrabold text-foreground mt-0.5">100%</h3>
          <p className="text-xs text-text-muted">Fully aligned with Indian Central & State laws</p>
        </div>

        <div className="h-px bg-border-muted" />

        <div className="p-3 bg-background rounded-xl border border-border-muted space-y-2 text-xs">
          <div className="flex justify-between items-center text-text-muted">
            <span>EPF ECR Return</span>
            <span className="text-emerald-500 font-bold flex items-center gap-1"><Check className="w-3.5 h-3.5" /> Filed</span>
          </div>
          <div className="flex justify-between items-center text-text-muted">
            <span>ESIC Monthly Challan</span>
            <span className="text-emerald-500 font-bold flex items-center gap-1"><Check className="w-3.5 h-3.5" /> Filed</span>
          </div>
          <div className="flex justify-between items-center text-text-muted">
            <span>Form 24Q (TDS Run)</span>
            <span className="text-emerald-500 font-bold flex items-center gap-1"><Check className="w-3.5 h-3.5" /> Ready</span>
          </div>
        </div>

        <div className="p-3.5 bg-primary/5 border border-primary/10 rounded-xl">
          <h4 className="text-xs font-bold text-primary flex items-center gap-1.5"><Lock className="w-3.5 h-3.5" /> Data Encryption</h4>
          <p className="text-[11px] text-text-muted mt-1 leading-relaxed">
            AES-256 encryption at rest and TLS 1.3 in transit, with role-based access control on every module.
          </p>
        </div>
      </div>

      {/* Right Compliance & Security Ledger */}
      <div className="lg:col-span-8 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="text-xs font-bold text-text-muted">Statutory & Security Audit Status:</span>
          <button className="px-2.5 py-1 bg-background hover:bg-card text-[11px] font-bold rounded border border-border-muted flex items-center gap-1 cursor-pointer">
            <Download className="w-3.5 h-3.5" /> Download ECR Text File
          </button>
        </div>

        <div className="border border-border-muted rounded-xl overflow-x-auto text-xs bg-card">
          <div className="min-w-[650px]">
            <div className="grid grid-cols-4 bg-background p-3 font-bold text-text-muted border-b border-border-muted">
              <div>Component</div>
              <div>Due Date</div>
              <div>Filing / Audit Date</div>
              <div className="text-right">Status</div>
            </div>
            <div className="divide-y divide-border-muted">
              {[
                { component: "EPF Monthly Deposit (May)", due: "15 Jun 2026", date: "14 Jun 2026", status: "Deposited", color: "text-emerald-500 bg-emerald-500/10 border-emerald-500/20" },
                { component: "ESIC Monthly Payout (May)", due: "15 Jun 2026", date: "14 Jun 2026", status: "Deposited", color: "text-emerald-500 bg-emerald-500/10 border-emerald-500/20" },
                { component: "PT Deposit (Karnataka / TN)", due: "20 Jun 2026", date: "19 Jun 2026", status: "Deposited", color: "text-emerald-500 bg-emerald-500/10 border-emerald-500/20" },
                { component: "TDS Filing Form 24Q (Q1)", due: "31 Jul 2026", date: "Pending Run", status: "Ready", color: "text-primary bg-primary/10 border-primary/20" },
                { component: "SOC 2 Access Log Audit", due: "30 Jun 2026", date: "Scheduled", status: "In Queue", color: "text-text-muted bg-background border-border-muted" },
              ].map((row, idx) => (
                <div key={idx} className="grid grid-cols-4 p-3 items-center hover:bg-background/50">
                  <div className="font-semibold text-foreground flex items-center gap-1.5">
                    {row.component.includes("SOC") && <FileCheck2 className="w-3.5 h-3.5 text-text-muted" />}
                    {row.component}
                  </div>
                  <div className="text-text-muted">{row.due}</div>
                  <div className="text-text-muted">{row.date}</div>
                  <div className="text-right">
                    <span className={`px-2 py-0.5 border rounded text-[10px] font-bold ${row.color}`}>
                      {row.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}