"use client";

import { useState, useMemo } from "react";
import { Calculator, IndianRupee, Building2, Shield, Gift, TrendingDown, BarChart3, FileText, Scale, ArrowRight, CheckCircle2, X, AlertTriangle, ExternalLink, Wallet, MinusCircle, PlusCircle } from "lucide-react";

/* ─── currency formatter ─── */
const inr = (n: number) =>
  `₹${Math.round(n).toLocaleString("en-IN")}`;

/* ─── compliance popup ─── */
function CompliancePopup({ open, onClose }: { open: boolean; onClose: () => void }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4" onClick={onClose}>
      <div className="relative w-full max-w-md bg-white dark:bg-slate-800 border border-gray-100 dark:border-slate-700 rounded-2xl p-8 shadow-2xl" onClick={e => e.stopPropagation()}>
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-600 dark:text-slate-400 hover:text-gray-900 dark:text-white"><X className="w-5 h-5" /></button>
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-xl bg-amber-500/10 flex items-center justify-center"><AlertTriangle className="w-5 h-5 text-amber-500" /></div>
          <h3 className="text-lg font-bold">Important Compliance Update</h3>
        </div>
        <p className="text-sm text-gray-600 dark:text-slate-400 leading-relaxed mb-6">Government compliance rules (PF, ESIC, Professional Tax, Minimum Wages) may change periodically. For accurate payroll calculations, please ensure you are using the latest updates from our platform.</p>
        <a href="https://aistudio.google.com/apps/dd9a5a9f-358c-4398-b28d-9363c5b4ff67?showAssistant=true&appParams=calculator&showPreview=true&fullscreenApplet=true" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 w-full px-6 py-3 rounded-xl bg-primary text-white font-semibold text-sm hover:bg-primary-hover transition-colors">
          Check Latest Updates <ExternalLink className="w-4 h-4" />
        </a>
        <p className="text-[11px] text-gray-600 dark:text-slate-400 text-center mt-3">Stay compliant. Avoid payroll errors.</p>
      </div>
    </div>
  );
}

/* ─── section wrapper ─── */
function Section({ id, children, className = "" }: { id?: string; children: React.ReactNode; className?: string }) {
  return <section id={id} className={`py-10 md:py-16 ${className}`}><div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">{children}</div></section>;
}

/* ─── info card ─── */
function InfoCard({ icon: Icon, title, children }: { icon: React.ElementType; title: string; children: React.ReactNode }) {
  return (
    <div className="enterprise-card rounded-2xl p-6 md:p-8">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0"><Icon className="w-5 h-5 text-primary" /></div>
        <h3 className="text-lg font-bold">{title}</h3>
      </div>
      <div className="text-sm text-gray-600 dark:text-slate-400 leading-relaxed space-y-2">{children}</div>
    </div>
  );
}

/* ─── comparison table data ─── */
const comparisonRows = [
  ["Auto Payroll Calculation – Accurate salary, PF, ESIC, PT computed instantly", "Manual Errors in Calculation – Wrong PF/ESIC, incorrect salary breakup"],
  ["LWP & Attendance Synced – Salary auto-adjusts based on leave & attendance", "Attendance Mismatch – Wrong paid days, incorrect deductions"],
  ["Compliance-Ready Logic – Built as per Wage Code & labour laws", "Compliance Risks – Penalties due to outdated rules or wrong structure"],
  ["One-Click Reports – Payroll, attendance, audit reports instantly", "Time-Consuming Reporting – Manual Excel reports, high effort"],
  ["Real-Time Dashboard – Live insights on payroll & workforce", "No Visibility – No real-time data, delayed decision-making"],
  ["Minimum Wage Validation – Auto-checks state-wise compliance (e.g., MP wages)", "Underpayment Risk – Salaries below minimum wage without alerts"],
  ["Automated Statutory Deductions – PF, ESIC, PT calculated correctly every time", "Wrong Deductions – Miscalculated or missed statutory payments"],
  ["Employee Transparency – Clear salary breakdown & reports", "Lack of Clarity – Employees confused about salary & deductions"],
  ["Centralized Document Management – Payslips, compliance docs in one place", "Scattered Records – Files lost across emails & folders"],
  ["Scalable for Any Industry – Works for manufacturing, retail, healthcare, etc.", "Not Scalable – Manual process breaks with team growth"],
];

/* ─── MP minimum wages data ─── */
const mpWages = [
  { category: "Unskilled", basic: "₹8,864", vda: "₹1,536", total: "₹10,400" },
  { category: "Semi-Skilled", basic: "₹9,864", vda: "₹1,536", total: "₹11,400" },
  { category: "Skilled", basic: "₹10,864", vda: "₹1,536", total: "₹12,400" },
  { category: "Highly Skilled", basic: "₹11,864", vda: "₹1,536", total: "₹13,400" },
];

/* ─── quick preset salaries ─── */
const presets = [15000, 25000, 40000, 75000, 150000];

/* ══════════════════════════════════════════════════════════════════════════
   SIMULATED PAYROLL CALCULATOR
   ══════════════════════════════════════════════════════════════════════════ */
function PayrollCalculatorWidget() {
  const [salary, setSalary] = useState(30000);

  const result = useMemo(() => {
    const gross = Math.max(0, salary);

    // Wages (Basic + DA + Retaining Allowance) — minimum 50% rule
    const wages = gross * 0.5;

    // Provident Fund — 12% each side, computed on wages
    const pfEmployee = wages * 0.12;
    const pfEmployer = wages * 0.12;

    // ESIC — applicable only if wages <= ₹21,000/month
    const esicApplicable = wages <= 21000;
    const esicEmployee = esicApplicable ? wages * 0.0075 : 0;
    const esicEmployer = esicApplicable ? wages * 0.0325 : 0;

    // Professional Tax — Madhya Pradesh slabs, FY 2026-27
    let pt = 0;
    if (gross <= 18750) pt = 0;
    else if (gross <= 25000) pt = 125;
    else if (gross <= 33333) pt = 166;
    else pt = 208;

    const totalEmployeeDeductions = pfEmployee + esicEmployee + pt;
    const netTakeHome = gross - totalEmployeeDeductions;
    const employerCost = gross + pfEmployer + esicEmployer;

    return { gross, wages, pfEmployee, pfEmployer, esicApplicable, esicEmployee, esicEmployer, pt, totalEmployeeDeductions, netTakeHome, employerCost };
  }, [salary]);

  const takeHomePct = result.gross > 0 ? (result.netTakeHome / result.gross) * 100 : 0;

  return (
    <div className="enterprise-card rounded-3xl p-6 md:p-10 max-w-5xl mx-auto border-primary/20 bg-gradient-to-br from-primary/[0.03] via-white dark:via-slate-800 to-transparent">
      <div className="grid md:grid-cols-2 gap-8 md:gap-10">

        {/* ── Input side ── */}
        <div className="flex flex-col">
          <div className="flex items-center gap-2 text-xs font-bold text-primary uppercase tracking-wider mb-2">
            <Calculator className="w-3.5 h-3.5" /> Simulated Calculator
          </div>
          <h3 className="text-xl md:text-2xl font-extrabold mb-1">Estimate Your Monthly Payroll</h3>
          <p className="text-sm text-gray-600 dark:text-slate-400 mb-6">Move the slider or enter a gross monthly salary to see an instant breakdown.</p>

          <label className="text-xs font-bold text-gray-600 dark:text-slate-400 uppercase tracking-wide mb-2 block">Gross Monthly Salary</label>
          <div className="flex items-center gap-2 mb-4">
            <div className="relative flex-1">
              <IndianRupee className="w-4 h-4 text-gray-600 dark:text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="number"
                min={0}
                step={500}
                value={salary}
                onChange={(e) => setSalary(Math.max(0, Number(e.target.value) || 0))}
                className="w-full bg-white dark:bg-slate-800 border border-gray-100 dark:border-slate-700 rounded-xl py-3 pl-9 pr-4 text-lg font-bold text-gray-900 dark:text-white focus:outline-none focus:border-primary transition-colors"
              />
            </div>
            <button
              onClick={() => setSalary((s) => Math.max(0, s - 1000))}
              aria-label="Decrease salary"
              className="w-11 h-11 shrink-0 rounded-xl border border-gray-100 dark:border-slate-700 flex items-center justify-center text-gray-600 dark:text-slate-400 hover:border-primary hover:text-primary transition-colors cursor-pointer"
            >
              <MinusCircle className="w-4 h-4" />
            </button>
            <button
              onClick={() => setSalary((s) => s + 1000)}
              aria-label="Increase salary"
              className="w-11 h-11 shrink-0 rounded-xl border border-gray-100 dark:border-slate-700 flex items-center justify-center text-gray-600 dark:text-slate-400 hover:border-primary hover:text-primary transition-colors cursor-pointer"
            >
              <PlusCircle className="w-4 h-4" />
            </button>
          </div>

          <input
            type="range"
            min={5000}
            max={200000}
            step={500}
            value={salary}
            onChange={(e) => setSalary(Number(e.target.value))}
            className="w-full accent-[color:var(--primary)] mb-4"
          />

          <div className="flex flex-wrap gap-2 mb-6">
            {presets.map((p) => (
              <button
                key={p}
                onClick={() => setSalary(p)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-colors cursor-pointer ${salary === p
                  ? "bg-primary text-white border-primary"
                  : "border-gray-100 dark:border-slate-700 text-gray-600 dark:text-slate-400 hover:border-primary hover:text-primary"
                  }`}
              >
                {inr(p)}
              </button>
            ))}
          </div>

          <div className="mt-auto p-4 rounded-xl bg-white dark:bg-slate-800 border border-gray-100 dark:border-slate-700">
            <div className="flex items-center justify-between text-xs mb-2">
              <span className="text-gray-600 dark:text-slate-400 font-bold uppercase tracking-wide">Take-Home %</span>
              <span className="font-bold text-gray-900 dark:text-white">{takeHomePct.toFixed(1)}%</span>
            </div>
            <div className="h-2 rounded-full bg-gray-100 dark:bg-slate-700 overflow-hidden">
              <div
                className="h-full bg-primary rounded-full transition-all duration-300"
                style={{ width: `${Math.min(100, Math.max(0, takeHomePct))}%` }}
              />
            </div>
          </div>
        </div>

        {/* ── Results side ── */}
        <div className="flex flex-col">
          <div className="flex items-center gap-3 mb-4 p-4 rounded-2xl bg-primary text-white">
            <div className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center shrink-0">
              <Wallet className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-white/80 block">Estimated Net Take-Home</span>
              <span className="text-2xl font-extrabold">{inr(result.netTakeHome)}<span className="text-sm font-semibold text-white/80"> / month</span></span>
            </div>
          </div>

          <div className="space-y-2 text-sm">
            <ResultRow label="Gross Monthly Salary" value={inr(result.gross)} />
            <ResultRow label="Wages (Basic + DA, 50% rule)" value={inr(result.wages)} muted />
            <div className="h-px bg-gray-100 dark:bg-slate-700 my-1" />
            <ResultRow label="PF – Employee (12% of wages)" value={`– ${inr(result.pfEmployee)}`} negative />
            <ResultRow
              label={result.esicApplicable ? "ESIC – Employee (0.75% of wages)" : "ESIC – Employee (wages > ₹21,000, N/A)"}
              value={result.esicApplicable ? `– ${inr(result.esicEmployee)}` : "– ₹0"}
              negative={result.esicApplicable}
            />
            <ResultRow label="Professional Tax (MP slab)" value={`– ${inr(result.pt)}`} negative />
            <div className="h-px bg-gray-100 dark:bg-slate-700 my-1" />
            <ResultRow label="Total Employee Deductions" value={`– ${inr(result.totalEmployeeDeductions)}`} negative bold />
            <ResultRow label="Net Take-Home" value={inr(result.netTakeHome)} highlight bold />
          </div>

          <div className="mt-4 p-3 rounded-xl bg-white dark:bg-slate-800 border border-gray-100 dark:border-slate-700 text-xs text-gray-600 dark:text-slate-400 flex items-start gap-2">
            <Building2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
            <span>
              Employer's total cost, including PF ({inr(result.pfEmployer)}) and ESIC ({inr(result.esicEmployer)}) contributions, is approximately{" "}
              <strong className="text-gray-900 dark:text-white">{inr(result.employerCost)}</strong> per month.
            </span>
          </div>

          <p className="text-[11px] text-gray-600 dark:text-slate-400 text-center mt-4">
            Indicative estimate only, based on standard Wage Code rules and Madhya Pradesh PT slabs. Excludes income tax, HRA, gratuity, and company-specific structures.
          </p>
        </div>
      </div>
    </div>
  );
}

function ResultRow({
  label,
  value,
  negative = false,
  highlight = false,
  bold = false,
  muted = false,
}: {
  label: string;
  value: string;
  negative?: boolean;
  highlight?: boolean;
  bold?: boolean;
  muted?: boolean;
}) {
  return (
    <div className={`flex items-center justify-between py-1.5 ${highlight ? "px-3 -mx-3 rounded-lg bg-primary/5" : ""}`}>
      <span className={`${muted ? "text-gray-600 dark:text-slate-400" : "text-gray-900 dark:text-white"} ${bold ? "font-bold" : ""}`}>{label}</span>
      <span
        className={`font-mono ${bold ? "font-bold" : "font-semibold"} ${negative ? "text-red-500" : highlight ? "text-primary text-base" : "text-gray-900 dark:text-white"
          }`}
      >
        {value}
      </span>
    </div>
  );
}

/* ─── main component ─── */
export default function PayrollCalculatorContent() {
  const [popupOpen, setPopupOpen] = useState(false);

  return (
    <>
      <CompliancePopup open={popupOpen} onClose={() => setPopupOpen(false)} />

      {/* ══════ HERO ══════ */}
      <section className="relative pt-16 pb-12 md:pt-20 md:pb-16 overflow-hidden">
        {/* Background gradient */}
        
        {/* Theme-aware ambient glowing blobs */}

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-bold mb-6 border border-primary/20">
            <Shield className="w-3.5 h-3.5" /> India Wage Code 2020 Compliant
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight leading-tight mb-6">
            Accurate Payroll.<br /><span className="text-primary">Zero Compliance Errors.</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-600 dark:text-slate-400 max-w-3xl mx-auto mb-6 leading-relaxed">
            Smart payroll calculator with PF, ESIC, PT, and real-time salary insights. Designed for the modern Indian workforce.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a href="#calculator" className="flex items-center gap-2 px-8 py-4 rounded-xl bg-primary text-white font-bold text-base hover:bg-primary-hover transition-all shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/30 hover:-translate-y-0.5">
              <Calculator className="w-5 h-5" /> Try the Calculator
            </a>
          </div>
        </div>
      </section>

      {/* ══════ SIMULATED PAYROLL CALCULATOR ══════ */}
      <Section id="calculator">
        <PayrollCalculatorWidget />
      </Section>

      {/* ══════ HOW PAYROLL WORKS ══════ */}
      <Section id="how-it-works">
        <div className="text-center mb-8">
          <h2 className="text-3xl md:text-4xl font-extrabold mb-4">How Payroll Calculations Work</h2>
          <p className="text-gray-600 dark:text-slate-400 text-base max-w-2xl mx-auto">As per New Wage Code 2020 – structured for better compliance and transparency</p>
        </div>
        <div className="grid md:grid-cols-2 gap-4">
          <InfoCard icon={IndianRupee} title="💰 Gross Salary">
            <p><strong>Gross Salary = Wages + Allowances</strong></p>
            <ul className="list-disc pl-5 space-y-1">
              <li><strong>Wages (Basic + DA + Retaining Allowance)</strong> must be <strong>at least 50% of total salary</strong></li>
              <li>If allowances exceed 50%, the excess is added back to wages for compliance calculations</li>
            </ul>
          </InfoCard>
          <InfoCard icon={IndianRupee} title="💵 Net Salary (Take-Home Pay)">
            <p><strong>Net Salary = Gross Salary – (Deductions + Income Tax)</strong></p>
            <p>Deductions include statutory contributions like PF, ESIC, Professional Tax, and other applicable components.</p>
          </InfoCard>
          <InfoCard icon={FileText} title="🧾 Wages (Basic + DA)">
            <ul className="list-disc pl-5 space-y-1">
              <li><strong>Basic Pay + DA + Retaining Allowance ≥ 50% of total salary</strong></li>
              <li>This directly impacts PF, ESIC, gratuity, and bonus calculations</li>
              <li>Ensures standardization across salary structures</li>
            </ul>
          </InfoCard>
          <InfoCard icon={Building2} title="🏠 House Rent Allowance (HRA)">
            <p>HRA is part of allowances and depends on salary structure. Calculated based on:</p>
            <ul className="list-disc pl-5 space-y-1">
              <li>Actual HRA received</li>
              <li>Rent paid minus 10% of wages</li>
              <li>50% of wages (metro cities) or 40% (non-metro cities)</li>
            </ul>
            <p>The lowest of the above is considered for tax exemption.</p>
          </InfoCard>
          <InfoCard icon={Shield} title="🏦 Provident Fund (PF)">
            <p>PF is calculated on <strong>wages (Basic + DA + Retaining Allowance)</strong>:</p>
            <ul className="list-disc pl-5 space-y-1">
              <li><strong>Employee Contribution:</strong> 12%</li>
              <li><strong>Employer Contribution:</strong> 12%</li>
            </ul>
            <p>Higher wage definition under new code may increase PF contributions.</p>
          </InfoCard>
          <InfoCard icon={Shield} title="🏥 Employee State Insurance (ESIC)">
            <p>Applicable if <strong>wages ≤ ₹21,000/month</strong>:</p>
            <ul className="list-disc pl-5 space-y-1">
              <li><strong>Employee Contribution:</strong> 0.75% of wages</li>
              <li><strong>Employer Contribution:</strong> 3.25% of wages</li>
            </ul>
          </InfoCard>
          <InfoCard icon={FileText} title="🧾 Professional Tax (PT) – MP Slabs FY 2026-27">
            <ul className="list-disc pl-5 space-y-1">
              <li>Up to ₹18,750 per month: <strong>Nil</strong></li>
              <li>₹18,751 - ₹25,000 per month: <strong>₹125/month</strong> (₹174 in March)</li>
              <li>₹25,001 - ₹33,333 per month: <strong>₹166/month</strong> (₹174 in March)</li>
              <li>Above ₹33,334 per month: <strong>₹208/month</strong> (₹212 in March)</li>
            </ul>
          </InfoCard>
          <InfoCard icon={Gift} title="🎁 Gratuity & 🎯 Bonus">
            <p><strong>Gratuity = (Basic + DA) × 15/26 × Years of Service</strong></p>
            <p className="mt-2">Bonus is calculated on wages:</p>
            <ul className="list-disc pl-5 space-y-1">
              <li>Minimum: <strong>8.33%</strong> | Maximum: <strong>20%</strong></li>
            </ul>
          </InfoCard>
          <InfoCard icon={TrendingDown} title="📉 Leave Without Pay (LWP)">
            <p><strong>LWP Deduction = (Monthly Salary ÷ Working Days) × LWP Days</strong></p>
          </InfoCard>
        </div>
      </Section>


      {/* ══════ INCOME TAX ══════ */}
      <Section id="income-tax">
        <div className="text-center mb-8">
          <h2 className="text-3xl md:text-4xl font-extrabold mb-4">📊 Income Tax Calculation Rules (India)</h2>
        </div>
        <div className="grid md:grid-cols-2 gap-5 mb-6">
          <div className="enterprise-card rounded-2xl p-6 md:p-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-amber-500/10 flex items-center justify-center"><FileText className="w-5 h-5 text-amber-500" /></div>
              <h3 className="text-lg font-bold">🧾 Old Tax Regime</h3>
            </div>
            <div className="text-sm text-gray-600 dark:text-slate-400 space-y-2">
              <p className="font-mono text-xs bg-primary/5 p-3 rounded-lg">Income Tax = (Basic + Allowances – Deductions) × 12 – (Declared Investments + Standard Deduction)</p>
              <ul className="list-disc pl-5 space-y-1">
                <li>Deductions include: ESIC, Professional Tax (PT), etc.</li>
                <li>Standard Deduction: <strong>₹50,000</strong></li>
                <li>Allows multiple exemptions and deductions under different sections</li>
              </ul>
            </div>
          </div>
          <div className="enterprise-card rounded-2xl p-6 md:p-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center"><FileText className="w-5 h-5 text-emerald-500" /></div>
              <h3 className="text-lg font-bold">🆕 New Tax Regime (Updated)</h3>
            </div>
            <div className="text-sm text-gray-600 dark:text-slate-400 space-y-2">
              <p className="font-mono text-xs bg-primary/5 p-3 rounded-lg">Income Tax = (Basic + Allowances – Deductions) × 12 – Standard Deduction</p>
              <ul className="list-disc pl-5 space-y-1">
                <li>Only ESIC is considered as a deduction (limited deductions allowed)</li>
                <li>Standard Deduction: <strong>₹75,000</strong></li>
                <li>Lower tax rates but fewer exemptions</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Exemptions */}
        <div className="enterprise-card rounded-2xl p-6 md:p-8 mb-4">
          <h3 className="text-lg font-bold mb-4">📌 Available Exemptions (Old Regime)</h3>
          <div className="grid md:grid-cols-2 gap-4 text-sm text-gray-600 dark:text-slate-400">
            <ul className="list-disc pl-5 space-y-1.5">
              <li><strong>Chapter VI-A:</strong> Section 80C (LIC, PF, ELSS), 80D (Medical Insurance), 80E (Education Loan)</li>
              <li>Section 80CCD(2) and 80JJAA may still apply in specific cases</li>
              <li>Interest on Housing Loan (Section 24)</li>
            </ul>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>House Rent Allowance (HRA)</li>
              <li>Professional Tax (PT)</li>
              <li>Children Education Allowance</li>
            </ul>
          </div>
        </div>

        {/* Regime choice */}
        <div className="enterprise-card rounded-2xl p-6 md:p-8 border-primary/30 bg-primary/[0.03]">
          <h3 className="text-lg font-bold mb-3">⚖️ Choosing the Right Tax Regime</h3>
          <div className="grid md:grid-cols-2 gap-4 text-sm text-gray-600 dark:text-slate-400">
            <div className="flex items-start gap-2"><Scale className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" /><div><strong>Old Tax Regime:</strong> Higher tax rates + multiple exemptions and deductions</div></div>
            <div className="flex items-start gap-2"><Scale className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" /><div><strong>New Tax Regime:</strong> Lower tax rates + minimal exemptions</div></div>
          </div>
          <p className="text-xs text-gray-600 dark:text-slate-400 mt-4">👉 The choice depends on your salary structure, investments, and eligible deductions.</p>
        </div>
      </Section>

      {/* ══════ VALUE PROPOSITION ══════ */}
      <Section id="value" className="bg-primary/[0.02]">
        <div className="max-w-4xl mx-auto text-center mb-8">
          <p className="text-base md:text-lg text-gray-600 dark:text-slate-400 leading-relaxed mb-6">
            Unlock complete financial clarity with a <strong>compliance-ready payroll calculator</strong> built as per <strong>India&apos;s latest Wage Code and Code on Social Security 2020</strong>. Our advanced platform simplifies complex salary structures by ensuring accurate calculations of <strong>basic wages (minimum 50% rule), PF, ESIC, gratuity, bonus, and take-home salary</strong> — all in one place.
          </p>
          <p className="text-base md:text-lg text-gray-600 dark:text-slate-400 leading-relaxed">
            Eliminate payroll confusion and compliance risks with automated calculations for:
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-4xl mx-auto">
          {["Provident Fund (PF) contributions", "ESIC eligibility and deductions", "Professional Tax (state-wise)", "Gratuity and bonus calculations", "Loss of Pay (LWP) and attendance impact", "Real-time salary insights"].map((item, i) => (
            <div key={i} className="flex items-center gap-3 enterprise-card rounded-xl p-4">
              <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
              <span className="text-sm font-medium">{item}</span>
            </div>
          ))}
        </div>
      </Section>

      {/* ══════ COMPARISON TABLE ══════ */}
      <Section id="comparison">
        <div className="text-center mb-6">
          <h2 className="text-2xl md:text-3xl font-extrabold mb-3">Still managing payroll on Excel?</h2>
          <p className="text-gray-600 dark:text-slate-400 text-base">Here&apos;s what it&apos;s really costing you…</p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse enterprise-card rounded-2xl overflow-hidden text-sm">
            <thead>
              <tr className="bg-primary/10">
                <th className="text-left px-6 py-4 font-bold text-primary">🚀 A4 Tool HRMS Solution</th>
                <th className="text-left px-6 py-4 font-bold text-red-500 dark:text-red-400">⚠️ Manual Payroll (Real Problems)</th>
              </tr>
            </thead>
            <tbody>
              {comparisonRows.map(([a4, manual], i) => (
                <tr key={i} className="border-t border-gray-100 dark:border-slate-700 hover:bg-primary/5 transition-colors">
                  <td className="px-6 py-3.5"><div className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" /><span>{a4}</span></div></td>
                  <td className="px-6 py-3.5 text-gray-600 dark:text-slate-400"><div className="flex items-start gap-2"><X className="w-4 h-4 text-red-400 shrink-0 mt-0.5" /><span>{manual}</span></div></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      {/* ══════ FINAL CTA ══════ */}
      <section className="py-16 md:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 border border-slate-700/50 shadow-2xl shadow-primary/10 p-10 md:p-16 text-center">
            {/* Background glows */}
            <div className="absolute -top-24 -left-24 w-72 h-72 bg-primary/25 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute -bottom-24 -right-24 w-72 h-72 bg-blue-500/15 rounded-full blur-3xl pointer-events-none" />

            <div className="relative z-10">
              {/* Badge */}
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/20 border border-primary/30 text-primary text-xs font-bold mb-6">
                <BarChart3 className="w-3.5 h-3.5" />
                Trusted by 500+ Indian Businesses
              </span>

              <h2 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight mb-4 leading-tight">
                Ready to Automate Your<br className="hidden md:block" />{" "}
                <span className="text-primary">Entire Payroll?</span>
              </h2>
              <p className="text-slate-400 text-base md:text-lg max-w-2xl mx-auto mb-10 leading-relaxed">
                Move beyond manual errors. A4Tool handles PF, ESIC, TDS, PT, and salary slips — fully compliant with India's Wage Code 2020 — so your HR team can focus on people, not paperwork.
              </p>

              {/* Trust stats */}
              <div className="flex flex-wrap justify-center gap-x-10 gap-y-4 mb-10">
                {[
                  { stat: "100%", label: "Wage Code Compliant" },
                  { stat: "10 hrs", label: "Saved per Month" },
                  { stat: "₹0", label: "Compliance Penalties" },
                ].map(({ stat, label }) => (
                  <div key={label} className="text-center">
                    <div className="text-2xl font-extrabold text-white">{stat}</div>
                    <div className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider mt-0.5">{label}</div>
                  </div>
                ))}
              </div>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <a
                  href="/pricing"
                  className="flex items-center gap-2.5 px-8 py-4 rounded-xl bg-primary text-white font-bold text-base hover:bg-primary-hover transition-all shadow-lg shadow-primary/30 hover:shadow-xl hover:shadow-primary/40 hover:-translate-y-0.5 active:scale-95"
                >
                  View Pricing Plans
                  <ArrowRight className="w-5 h-5" />
                </a>

              </div>

              <p className="text-slate-600 text-xs mt-6">No credit card required · Setup in under 30 minutes · Cancel anytime</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}