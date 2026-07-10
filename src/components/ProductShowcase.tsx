"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  CreditCard, 
  Clock, 
  ShieldAlert, 
  Users, 
  Laptop, 
  Check, 
  ArrowRight,
  TrendingUp,
  Download,
  Filter,
  Plus,
  Search,
  Sliders,
  Settings,
  Mail,
  ShieldCheck,
  Smartphone,
  MapPin,
  Calendar,
  AlertCircle
} from "lucide-react";

type ModuleType = "payroll" | "attendance" | "compliance" | "employees" | "assets";

export default function ProductShowcase() {
  const [activeTab, setActiveTab] = useState<ModuleType>("payroll");

  const tabs = [
    { id: "payroll", label: "Payroll Engine", icon: CreditCard, subtitle: "1-Click Statutory Payroll" },
    { id: "attendance", label: "Attendance & Rosters", icon: Clock, subtitle: "Biometric & Geofenced Sync" },
    { id: "compliance", label: "Statutory Compliance", icon: ShieldAlert, subtitle: "Provident Fund, ESIC & TDS" },
    { id: "employees", label: "Employee Lifecycle", icon: Users, subtitle: "Onboarding & Directory" },
    { id: "assets", label: "IT Asset Ledger", icon: Laptop, subtitle: "Hardware & SaaS Control" },
  ];

  return (
    <section id="showcase" className="py-8 md:py-12 bg-background border-b border-border-muted overflow-hidden relative transition-colors duration-250">
      {/* Background decoration */}
      <div className="absolute top-0 right-1/4 w-[400px] h-[400px] bg-[radial-gradient(circle_at_center,rgba(29,78,216,0.035),transparent_60%)] pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-[400px] h-[400px] bg-[radial-gradient(circle_at_center,rgba(29,78,216,0.025),transparent_60%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold text-primary uppercase tracking-widest bg-primary/5 border border-primary/10 px-3 py-1 rounded-full">
            Product Walkthrough
          </span>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-foreground mt-4 mb-4">
            Designed for Operators. Loved by Finance.
          </h2>
          <p className="text-base md:text-lg text-text-muted">
            A single, comprehensive platform. Switch between payroll runs, compliance checks, shift schedules, and IT assignments instantly.
          </p>
        </div>

        {/* Modular Navigation Tabs */}
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-2 lg:gap-3 mb-8 md:mb-12">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = tab.id === activeTab;
            
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as ModuleType)}
                className={`flex flex-col lg:flex-row items-center lg:items-start text-center lg:text-left gap-2 p-3 rounded-xl border text-[11px] md:text-sm font-bold transition-all cursor-pointer h-full ${
                  tab.id === "assets" ? "col-span-2 lg:col-span-1" : ""
                } ${
                  isActive 
                    ? "bg-foreground text-background border-foreground shadow-lg" 
                    : "border-border-muted bg-card text-text-muted hover:border-text-muted hover:text-foreground"
                }`}
              >
                <Icon className="w-5 h-5 shrink-0" />
                <div>
                  <div className="font-bold leading-tight">{tab.label}</div>
                  <div className={`text-[9px] lg:text-[10px] mt-1 font-medium ${isActive ? "text-primary font-extrabold" : "text-text-muted"}`}>
                    {tab.subtitle}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* High Fidelity Screen Mockup */}
        <div className="max-w-6xl mx-auto border border-border-muted rounded-2xl bg-card p-2 md:p-4 shadow-2xl relative">
          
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
                {activeTab === "attendance" && <AttendanceShowcase />}
                {activeTab === "compliance" && <ComplianceShowcase />}
                {activeTab === "employees" && <EmployeesShowcase />}
                {activeTab === "assets" && <AssetsShowcase />}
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
              <Calendar className="w-3.5 h-3.5" /> Shift Roster Planner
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
   COMPLIANCE SHOWCASE COMPONENT
   ============================================================================ */
function ComplianceShowcase() {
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
      </div>

      {/* Right Compliance Ledger */}
      <div className="lg:col-span-8 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="text-xs font-bold text-text-muted">Statutory Submissions Status:</span>
          <button className="px-2.5 py-1 bg-background hover:bg-card text-[11px] font-bold rounded border border-border-muted flex items-center gap-1 cursor-pointer">
            <Download className="w-3.5 h-3.5" /> Download ECR Text File
          </button>
        </div>

        <div className="border border-border-muted rounded-xl overflow-x-auto text-xs bg-card">
          <div className="min-w-[650px]">
            <div className="grid grid-cols-4 bg-background p-3 font-bold text-text-muted border-b border-border-muted">
              <div>Statutory Component</div>
              <div>Due Date</div>
              <div>Filing Date</div>
              <div className="text-right">Status</div>
            </div>
            <div className="divide-y divide-border-muted">
              {[
                { component: "EPF Monthly Deposit (May)", due: "15 Jun 2026", date: "14 Jun 2026", status: "Deposited", color: "text-emerald-500 bg-emerald-500/10 border-emerald-500/20" },
                { component: "ESIC Monthly Payout (May)", due: "15 Jun 2026", date: "14 Jun 2026", status: "Deposited", color: "text-emerald-500 bg-emerald-500/10 border-emerald-500/20" },
                { component: "PT Deposit (Karnataka / TN)", due: "20 Jun 2026", date: "19 Jun 2026", status: "Deposited", color: "text-emerald-500 bg-emerald-500/10 border-emerald-500/20" },
                { component: "TDS Filing Form 24Q (Q1)", due: "31 Jul 2026", date: "Pending Run", status: "Ready", color: "text-primary bg-primary/10 border-primary/20" },
              ].map((row, idx) => (
                <div key={idx} className="grid grid-cols-4 p-3 items-center hover:bg-background/50">
                  <div className="font-semibold text-foreground">{row.component}</div>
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

/* ============================================================================
   EMPLOYEES SHOWCASE COMPONENT
   ============================================================================ */
function EmployeesShowcase() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 p-2 md:p-4">
      {/* Onboarding Funnel */}
      <div className="lg:col-span-4 space-y-4">
        <div>
          <span className="text-[10px] font-bold text-text-muted uppercase tracking-wider block">Candidate Funnel</span>
          <h3 className="text-xl font-bold text-foreground mt-0.5">Active Onboardings</h3>
          <p className="text-xs text-text-muted">Candidates with pending document checks</p>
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
      </div>

      {/* Employee Registry */}
      <div className="lg:col-span-8 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="relative w-64">
            <Search className="w-3.5 h-3.5 text-text-muted absolute left-3 top-2.5" />
            <input 
              type="text" 
              placeholder="Search by name, ID or UAN..." 
              className="w-full bg-background border border-border-muted rounded-lg py-1.5 pl-9 pr-4 text-xs text-foreground focus:outline-none focus:border-text-muted"
              readOnly
            />
          </div>
          <button className="px-3 py-1.5 bg-primary hover:bg-primary-hover text-white text-xs font-bold rounded-lg flex items-center gap-1 cursor-pointer">
            <Plus className="w-3.5 h-3.5" /> Add Employee
          </button>
        </div>

        <div className="border border-border-muted rounded-xl overflow-x-auto text-xs bg-card">
          <div className="min-w-[650px]">
            <div className="grid grid-cols-4 bg-background p-3 font-bold text-text-muted border-b border-border-muted">
              <div>Employee Profile</div>
              <div>UAN Number</div>
              <div>Bank Accounts</div>
              <div className="text-right">Custom Attributes</div>
            </div>
            <div className="divide-y divide-border-muted">
              {[
                { name: "Rahul Deshmukh", id: "EMP-003", uan: "100984859012", bank: "HDFC •••• 9802", custom: "T-Shirt: L • Blood: O+" },
                { name: "Sneha Patil", id: "EMP-045", uan: "100584739103", bank: "ICICI •••• 1042", custom: "T-Shirt: S • Blood: A-" },
                { name: "Vicky Kaushal", id: "EMP-092", uan: "100293849501", bank: "SBI •••• 4093", custom: "T-Shirt: XL • Blood: B+" },
              ].map((row, i) => (
                <div key={i} className="grid grid-cols-4 p-3 items-center hover:bg-background/50">
                  <div>
                    <div className="font-semibold text-foreground">{row.name}</div>
                    <div className="text-[10px] text-text-muted">{row.id}</div>
                  </div>
                  <div className="text-text-muted font-mono">{row.uan}</div>
                  <div className="text-text-muted font-mono">{row.bank}</div>
                  <div className="text-right text-text-muted">{row.custom}</div>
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
                    <span className={`px-2 py-0.5 rounded text-[9px] font-bold ${
                      row.state === "Active" ? "bg-emerald-500/10 text-emerald-500" : "bg-red-500/10 text-red-500 animate-pulse"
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
