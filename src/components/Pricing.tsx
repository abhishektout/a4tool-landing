"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Check, ArrowRight, ShieldCheck, Clock, Zap, Smartphone, Sparkles } from "lucide-react";

import ShinyButton from "@/Animations/ShinyButton";
import { cn } from "@/lib/utils";

type PlanId = "starter" | "growth" | "scale" | "enterprise";

const plansData = {
  starter: {
    name: "Starter",
    priceMonthly: 49,
    modules: [
      { id: "core_hr", name: "Core HR & Employee DB" },
      { id: "attendance", name: "Time & Attendance" },
      { id: "leave", name: "Leave Management" },
      { id: "reports_basic", name: "Basic Reports" },
      { id: "ess", name: "Employee Self-Service" }
    ]
  },
  growth: {
    name: "Growth",
    priceMonthly: 95,
    modules: [
      { id: "core_hr", name: "Core HR & Employee DB" },
      { id: "attendance", name: "Time & Attendance" },
      { id: "leave", name: "Leave Management" },
      { id: "payroll", name: "Payroll Management" },
      { id: "payroll_advanced", name: "Advanced Payroll ( Compliance, Bonus , FNF )" },
      { id: "hiring", name: "Hiring & Onboarding" },
      { id: "asset", name: "Asset Management" },
      { id: "invoicing", name: "Invoicing & Payments" },
      { id: "workflows", name: "Workflow Automation" },
      { id: "ess", name: "Employee Self-Service" },
      { id: "reports_basic", name: "Basic Reports" },
      { id: "reports_advanced", name: "Advanced Reports and Analytics" }
    ]
  },
  scale: {
    name: "Scale",
    priceMonthly: 159,
    modules: [
      { id: "core_hr", name: "Core HR & Employee DB" },
      { id: "attendance", name: "Time & Attendance" },
      { id: "leave", name: "Leave Management" },
      { id: "payroll", name: "Payroll Management" },
      { id: "payroll_advanced", name: "Advanced Payroll ( Compliance, Bonus , FNF )" },
      { id: "hiring", name: "Hiring & Onboarding" },
      { id: "asset", name: "Asset Management" },
      { id: "invoicing", name: "Invoicing & Payments" },
      { id: "workflows", name: "Workflow Automation" },
      { id: "ess", name: "Employee Self-Service" },
      { id: "reports_basic", name: "Basic Reports" },
      { id: "reports_advanced", name: "Advanced Reports and Analytics" },
      { id: "performance", name: "Performance & Career" },
      { id: "okrs", name: "OKRs / Goal Tracking" },
      { id: "compliance", name: "Data Protection & Controls" },
      { id: "api", name: "API Integrations" },
      { id: "offboarding", name: "Offboarding and Full & Final Settlements " },
      { id: "rbam", name: "Role-based Access & Audit Logs" },
      { id: "priority", name: "Priority Support" }
    ]
  },
  enterprise: {
    name: "Enterprise",
    priceMonthly: 0,
    modules: [
      { id: "all_features", name: "All Scale Features" },
      { id: "account_mgr", name: "Dedicated Account Manager" },
      { id: "custom_int", name: "Custom Integrations" },
      { id: "sla", name: "SLA & Security Controls" }
    ]
  }
};

export default function Pricing() {
  const [isAnnual, setIsAnnual] = useState(true);

  const [selectedPlan, setSelectedPlan] = useState<PlanId>("growth");
  const [employees, setEmployees] = useState(10);
  const router = useRouter();

  const currentPlan = plansData[selectedPlan];
  const ratePerEmployee = selectedPlan === "enterprise"
    ? 0
    : (isAnnual ? Math.floor(currentPlan.priceMonthly * 0.8) : currentPlan.priceMonthly);

  const estimatedMonthly = employees * ratePerEmployee;

  return (
    <section id="pricing" className="pt-10 pb-10 md:pt-16 md:pb-16 bg-transparent relative overflow-hidden transition-colors duration-250">
      {/* Background */}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Header */}
        <div className="text-center max-w-4xl mx-auto mb-16">
          <span className="text-xs font-bold text-[#0A66C2] dark:text-blue-400 uppercase tracking-widest bg-blue-50 dark:bg-blue-500/10 border border-blue-100 dark:border-blue-500/20 px-3 py-1 rounded-full mb-6 inline-block shadow-sm">
            Pricing Plans
          </span>
          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-gray-900 dark:text-white mb-6">
            Simple, Transparent Pricing for Your Entire HR Operations
          </h2>
          <p className="text-lg md:text-xl text-gray-600 dark:text-slate-400 mb-8 max-w-3xl mx-auto leading-relaxed">
            Rated 4.9/5 by 500+ Indian Startups. The only HRMS that handles the "Indian Compliance Nightmare" automatically. Save 10 hours a week and keep your employees happy.
          </p>

          {/* Billing Toggle */}
          <div className="flex items-center justify-center gap-3">
            <span className={cn("text-sm font-semibold", !isAnnual ? "text-gray-900 dark:text-white" : "text-gray-600 dark:text-slate-400")}>Monthly</span>
            <button
              onClick={() => setIsAnnual(!isAnnual)}
              className="relative inline-flex h-7 w-14 items-center rounded-full bg-primary/20 border border-primary/30 transition-colors focus:outline-none"
            >
              <span className={cn("inline-block h-5 w-5 transform rounded-full bg-primary transition-transform", isAnnual ? "translate-x-8" : "translate-x-1")} />
            </button>
            <span className={cn("text-sm font-semibold flex items-center gap-2", isAnnual ? "text-gray-900 dark:text-white" : "text-gray-600 dark:text-slate-400")}>
              Yearly 
              <span className={cn(
                "text-xs py-0.5 px-2 rounded-full font-bold transition-all duration-300",
                isAnnual 
                  ? "bg-emerald-500 text-white shadow-[0_0_10px_rgba(16,185,129,0.4)] scale-105" 
                  : "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-500 opacity-70"
              )}>
                20% discount
              </span>
            </span>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-24">

          {/* Starter */}
          <div
            onClick={() => setSelectedPlan("starter")}
            className={cn("bg-white dark:bg-slate-800 border rounded-3xl p-5 flex flex-col relative transition-all cursor-pointer", selectedPlan === "starter" ? "border-primary ring-2 ring-primary/20 shadow-md bg-primary/5" : "border-gray-100 dark:border-slate-700 shadow-sm hover:border-primary/30")}
          >
            <div className="mb-4">
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2 mb-1">Starter</h3>
              <p className="text-sm text-gray-600 dark:text-slate-400 mb-3 h-10">For small companies / startups (5-20 employees)</p>
              <div className="flex items-baseline gap-2 mb-1">
                {isAnnual && <span className="text-lg font-semibold text-gray-600 dark:text-slate-400 line-through">₹49</span>}
                <span className="text-4xl font-extrabold text-gray-900 dark:text-white">₹{isAnnual ? Math.floor(49 * 0.8) : 49}</span>
                <span className="text-gray-600 dark:text-slate-400 font-medium">/ user / mo</span>
              </div>
              <p className="text-xs text-emerald-600 dark:text-emerald-400 font-medium h-4">{isAnnual ? "Billed annually (1 month free)" : ""}</p>
            </div>

            <button className="w-full py-2.5 px-4 rounded-xl bg-gray-900 dark:bg-white text-white dark:text-gray-900 font-bold mb-4 hover:opacity-90 transition-opacity flex items-center justify-center gap-2">
              Get Started for Free <ArrowRight className="w-4 h-4" />
            </button>

            <div className="flex-1">
              <p className="text-xs font-bold text-gray-600 dark:text-slate-400 uppercase tracking-wider mb-3">What's Included</p>
              <ul className="space-y-3 text-sm text-gray-600 dark:text-slate-400">
                <li className="flex gap-3"><Check className="w-5 h-5 text-emerald-500 shrink-0" /> <span>Time & Attendance</span></li>
                <li className="flex gap-3"><Check className="w-5 h-5 text-emerald-500 shrink-0" /> <span>Employee Database (Core HR)</span></li>
                <li className="flex gap-3"><Check className="w-5 h-5 text-emerald-500 shrink-0" /> <span>Basic Reports</span></li>
                <li className="flex gap-3"><Check className="w-5 h-5 text-emerald-500 shrink-0" /> <span>Leave Management</span></li>
                <li className="flex gap-3"><Check className="w-5 h-5 text-emerald-500 shrink-0" /> <span>Employee Self-Service (ESS)</span></li>
              </ul>
            </div>
          </div>

          {/* Growth */}
          <div
            onClick={() => setSelectedPlan("growth")}
            className={cn("bg-white dark:bg-slate-800 border-2 rounded-3xl p-5 shadow-xl flex flex-col relative transform lg:-translate-y-4 z-10 transition-all cursor-pointer", selectedPlan === "growth" ? "border-primary ring-4 ring-primary/20 bg-primary/5" : "border-primary/50 shadow-primary/10 hover:border-primary")}
          >
            <div className="absolute -top-4 inset-x-0 flex justify-center">
              <span className="bg-primary text-white text-xs font-bold uppercase tracking-wider py-1.5 px-4 rounded-full shadow-md">Most Popular Choice</span>
            </div>
            <div className="mb-4 mt-3">
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2 mb-1">Growth</h3>
              <p className="text-sm text-gray-600 dark:text-slate-400 mb-3 h-10">For growing companies (best for fast growing startup)</p>
              <div className="flex items-baseline gap-2 mb-1">
                {isAnnual && <span className="text-lg font-semibold text-gray-600 dark:text-slate-400 line-through">₹95</span>}
                <span className="text-4xl font-extrabold text-gray-900 dark:text-white">₹{isAnnual ? Math.floor(95 * 0.8) : 95}</span>
                <span className="text-gray-600 dark:text-slate-400 font-medium">/ user / mo</span>
              </div>
              <p className="text-xs text-emerald-600 dark:text-emerald-400 font-medium h-4">{isAnnual ? "Billed annually (1 month free)" : ""}</p>
            </div>

            <div className="mb-4 w-full">
              <ShinyButton className="w-full flex justify-center gap-2 py-2.5 rounded-xl shadow-lg shadow-primary/25">
                Start My Free Trial <ArrowRight className="w-4 h-4" />
              </ShinyButton>
            </div>

            <div className="flex-1">
              <p className="text-xs font-bold text-gray-600 dark:text-slate-400 uppercase tracking-wider mb-3">What's Included</p>
              <ul className="space-y-3 text-sm text-gray-600 dark:text-slate-400">
                <li className="flex gap-3"><Check className="w-5 h-5 text-primary shrink-0" /> <span><strong>Everything in Starter +</strong></span></li>
                <li className="flex gap-3"><Check className="w-5 h-5 text-primary shrink-0" /> <span>Payroll Management</span></li>
                <li className="flex gap-3"><Check className="w-5 h-5 text-primary shrink-0" /> <span>Hiring & Onboarding</span></li>
                <li className="flex gap-3"><Check className="w-5 h-5 text-primary shrink-0" /> <span>Asset Management</span></li>
                <li className="flex gap-3"><Check className="w-5 h-5 text-primary shrink-0" /> <span>Advanced Payroll (compliance, bonuses)</span></li>
                <li className="flex gap-3"><Check className="w-5 h-5 text-primary shrink-0" /> <span>Invoicing & Payments</span></li>
                <li className="flex gap-3"><Check className="w-5 h-5 text-primary shrink-0" /> <span>Workflow Automation</span></li>
                <li className="flex gap-3"><Check className="w-5 h-5 text-primary shrink-0" /> <span>Advanced Reports & Analytics</span></li>
              </ul>
            </div>
          </div>

          {/* Scale */}
          <div
            onClick={() => setSelectedPlan("scale")}
            className={cn("bg-white dark:bg-slate-800 border rounded-3xl p-5 flex flex-col relative transition-all cursor-pointer", selectedPlan === "scale" ? "border-primary ring-2 ring-primary/20 shadow-md bg-primary/5" : "border-gray-100 dark:border-slate-700 shadow-sm hover:border-primary/30")}
          >
            <div className="mb-4">
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2 mb-1">Scale</h3>
              <p className="text-sm text-gray-600 dark:text-slate-400 mb-3 h-10">For large teams / scaling companies</p>
              <div className="flex items-baseline gap-2 mb-1">
                {isAnnual && <span className="text-lg font-semibold text-gray-600 dark:text-slate-400 line-through">₹159</span>}
                <span className="text-4xl font-extrabold text-gray-900 dark:text-white">₹{isAnnual ? Math.floor(159 * 0.8) : 159}</span>
                <span className="text-gray-600 dark:text-slate-400 font-medium">/ user / mo</span>
              </div>
              <p className="text-xs text-emerald-600 dark:text-emerald-400 font-medium h-4">{isAnnual ? "Billed annually (1 month free)" : ""}</p>
            </div>

            <button className="w-full py-2.5 px-4 rounded-xl bg-gray-900 dark:bg-white text-white dark:text-gray-900 font-bold mb-4 hover:opacity-90 transition-opacity flex items-center justify-center gap-2">
              Upgrade My HR Now <ArrowRight className="w-4 h-4" />
            </button>

            <div className="flex-1">
              <p className="text-xs font-bold text-gray-600 dark:text-slate-400 uppercase tracking-wider mb-3">What's Included</p>
              <ul className="space-y-3 text-sm text-gray-600 dark:text-slate-400">
                <li className="flex gap-3"><Check className="w-5 h-5 text-emerald-500 shrink-0" /> <span><strong>Everything in Growth +</strong></span></li>
                <li className="flex gap-3"><Check className="w-5 h-5 text-emerald-500 shrink-0" /> <span>Performance & Career Management</span></li>
                <li className="flex gap-3"><Check className="w-5 h-5 text-emerald-500 shrink-0" /> <span>OKRs / Goal Tracking</span></li>
                <li className="flex gap-3"><Check className="w-5 h-5 text-emerald-500 shrink-0" /> <span>Offboarding & Final Settlement</span></li>
                <li className="flex gap-3"><Check className="w-5 h-5 text-emerald-500 shrink-0" /> <span>Data Protection & Controls</span></li>
                <li className="flex gap-3"><Check className="w-5 h-5 text-emerald-500 shrink-0" /> <span>Role-based Access & Audit Logs</span></li>
                <li className="flex gap-3"><Check className="w-5 h-5 text-emerald-500 shrink-0" /> <span>API Integrations / Customization</span></li>
                <li className="flex gap-3"><Check className="w-5 h-5 text-emerald-500 shrink-0" /> <span>Priority Support</span></li>
              </ul>
            </div>
          </div>

          {/* Enterprise */}
          <div
            onClick={() => setSelectedPlan("enterprise")}
            className={cn("bg-white dark:bg-slate-800 border rounded-3xl p-5 flex flex-col relative transition-all cursor-pointer", selectedPlan === "enterprise" ? "border-primary ring-2 ring-primary/20 shadow-md bg-primary/5" : "border-gray-100 dark:border-slate-700 shadow-sm hover:border-primary/30")}
          >
            <div className="mb-4">
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2 mb-1">Enterprise</h3>
              <p className="text-sm text-gray-600 dark:text-slate-400 mb-3 h-10">Custom clients</p>
              <div className="flex items-baseline gap-1 mb-1">
                <span className="text-4xl font-extrabold text-gray-900 dark:text-white">Custom</span>
              </div>
              <p className="text-xs text-transparent font-medium h-4">Custom pricing</p>
            </div>

            <button className="w-full py-2.5 px-4 rounded-xl bg-white dark:bg-slate-800 border border-gray-100 dark:border-slate-700 text-gray-900 dark:text-white font-bold mb-4 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors flex items-center justify-center gap-2 shadow-sm">
              Contact Sales <ArrowRight className="w-4 h-4" />
            </button>

            <div className="flex-1">
              <p className="text-xs font-bold text-gray-600 dark:text-slate-400 uppercase tracking-wider mb-3">What's Included</p>
              <ul className="space-y-3 text-sm text-gray-600 dark:text-slate-400">
                <li className="flex gap-3"><Check className="w-5 h-5 text-emerald-500 shrink-0" /> <span><strong>All features</strong></span></li>
                <li className="flex gap-3"><Check className="w-5 h-5 text-emerald-500 shrink-0" /> <span>Dedicated Account Manager</span></li>
                <li className="flex gap-3"><Check className="w-5 h-5 text-emerald-500 shrink-0" /> <span>Custom integrations</span></li>
                <li className="flex gap-3"><Check className="w-5 h-5 text-emerald-500 shrink-0" /> <span>SLA & security controls</span></li>
              </ul>
            </div>
          </div>

        </div>

        {/* Pricing Calculator */}
        <div id="pricing-calculator" className="bg-white dark:bg-slate-800 border border-gray-100 dark:border-slate-700 rounded-3xl shadow-2xl p-6 md:p-10 mb-24 backdrop-blur-sm relative overflow-hidden">
          {/* Background decorations for calculator */}

          <div className="flex flex-col lg:flex-row gap-12 relative z-10">

            {/* Left Column: Configuration */}
            <div className="flex-1 space-y-12">

              {/* Employee Slider */}
              <div>
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-xl md:text-2xl font-bold text-gray-900 dark:text-white">How big is your organization?</h3>
                  <div className="bg-primary/10 text-primary px-4 py-1.5 rounded-full text-sm font-bold border border-primary/20 whitespace-nowrap">
                    {employees} Employees
                  </div>
                </div>

                <div className="relative pt-4 pb-8">
                  <input
                    type="range"
                    min="10"
                    max="500"
                    value={employees}
                    onChange={(e) => setEmployees(parseInt(e.target.value))}
                    className="w-full h-3 bg-slate-200 dark:bg-slate-800 rounded-full appearance-none cursor-pointer focus:outline-none [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-7 [&::-webkit-slider-thumb]:h-7 [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:border-4 [&::-webkit-slider-thumb]:border-primary [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:shadow-xl [&::-webkit-slider-thumb]:cursor-pointer [&::-moz-range-thumb]:w-7 [&::-moz-range-thumb]:h-7 [&::-moz-range-thumb]:bg-white [&::-moz-range-thumb]:border-4 [&::-moz-range-thumb]:border-primary [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:shadow-xl [&::-moz-range-thumb]:cursor-pointer [&::-moz-range-thumb]:appearance-none shadow-inner"
                    style={{
                      backgroundSize: `${((employees - 10) / 490) * 100}% 100%`,
                      backgroundImage: `linear-gradient(to right, #6366f1, #8b5cf6)`,
                      backgroundRepeat: 'no-repeat'
                    }}
                  />
                  <div className="flex justify-between text-sm text-gray-600 dark:text-slate-400 mt-5 font-bold px-1">
                    <span>10</span>
                    <span>125</span>
                    <span>250</span>
                    <span>375</span>
                    <span>500+</span>
                  </div>
                </div>
              </div>

              {/* Services Selection */}
              <div>
                <h3 className="text-xl md:text-2xl font-bold text-gray-900 dark:text-white mb-6">Included in {currentPlan.name} Plan</h3>
                <p className="text-sm text-gray-600 dark:text-slate-400 mb-6">These modules are included based on your selected plan.</p>
                <div className="flex flex-wrap gap-3">
                  {currentPlan.modules.map((service) => {
                    return (
                      <div
                        key={service.id}
                        className="px-4 py-2.5 rounded-full border border-gray-100 dark:border-slate-700 bg-white/50 dark:bg-slate-800/50 flex items-center gap-2.5 text-sm font-semibold text-gray-900 dark:text-white hover:border-primary/50 hover:bg-primary/5 hover:text-primary transition-all shadow-sm"
                      >
                        <Check className="w-4 h-4 text-emerald-500" />
                        {service.name}
                      </div>
                    );
                  })}
                </div>
              </div>

            </div>

            {/* Right Column: Estimate */}
            <div className="w-full lg:w-[420px] shrink-0">
              <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white rounded-[2rem] border border-slate-700/50 p-8 h-full flex flex-col relative overflow-hidden shadow-2xl shadow-primary/10">
                <div className="absolute top-0 right-0 p-6 opacity-20 pointer-events-none mix-blend-overlay">
                  <Sparkles className="w-40 h-40 text-primary" />
                </div>

                <div className="relative z-10 flex flex-col h-full">
                  <div>
                    <span className="text-xs font-bold text-primary uppercase tracking-widest bg-primary/20 border border-primary/20 px-3 py-1 rounded-full mb-4 inline-block shadow-[0_0_15px_rgba(var(--primary),0.3)]">
                      {currentPlan.name} Plan
                    </span>
                    <h3 className="text-2xl font-bold mb-2 text-slate-50">Estimated Monthly Plan</h3>
                    <p className="text-slate-400 text-sm mb-6">Instant estimate based on your team size and {currentPlan.name} plan.</p>

                    <div className="flex items-end gap-2 mb-2">
                      <span className="text-5xl font-black text-white tracking-tight drop-shadow-md">{selectedPlan === "enterprise" ? "Custom" : `₹${estimatedMonthly.toLocaleString()}`}</span>
                      {selectedPlan !== "enterprise" && <span className="text-slate-400 font-medium mb-1.5">/ month</span>}
                    </div>
                  </div>

                  <div className="space-y-3 mt-6 pt-6 border-t border-slate-700/50">
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-slate-400">Rate per employee</span>
                      <span className="font-bold text-white text-base bg-slate-800/50 px-3 py-1 rounded-lg border border-slate-700/50">{selectedPlan === "enterprise" ? "Custom" : `₹${ratePerEmployee}`}</span>
                    </div>
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-slate-400">Total Employees</span>
                      <span className="font-bold text-white text-base bg-slate-800/50 px-3 py-1 rounded-lg border border-slate-700/50">{employees}</span>
                    </div>
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-slate-400">Modules Included</span>
                      <span className="font-bold text-emerald-400 text-base bg-emerald-900/20 px-3 py-1 rounded-lg border border-emerald-900/50">{currentPlan.modules.length} modules</span>
                    </div>
                  </div>

                  <div className="mt-6 pt-6 border-t border-slate-700/50 grid grid-cols-2 gap-y-3 gap-x-3 mb-6">
                    {currentPlan.modules.slice(0, 8).map(service => {
                      return (
                        <div key={service.id} className="flex items-center gap-2 text-sm transition-opacity duration-200 text-slate-300">
                          <Check className="w-4 h-4 shrink-0 transition-colors duration-200 text-emerald-400 drop-shadow-[0_0_8px_rgba(52,211,153,0.5)]" />
                          <span className="truncate">{service.name}</span>
                        </div>
                      );
                    })}
                    {currentPlan.modules.length > 8 && (
                      <div className="flex items-center gap-2 text-sm text-slate-500 italic font-medium">
                        + {currentPlan.modules.length - 8} more...
                      </div>
                    )}
                  </div>

                  <div className="mt-auto pt-4">
                    <ShinyButton
                      className="w-full py-4 text-base rounded-xl shadow-[0_0_20px_rgba(var(--primary),0.3)]"
                      onClick={() => {
                        if (selectedPlan === "enterprise") {
                          document.getElementById("demo")?.scrollIntoView({ behavior: "smooth" });
                        } else {
                          const params = new URLSearchParams({
                            plan: selectedPlan,
                            employees: String(employees),
                            billing: isAnnual ? "annual" : "monthly",
                          });
                          router.push(`/signup?${params.toString()}`);
                        }
                      }}
                    >
                      {selectedPlan === "enterprise" ? "Contact Sales" : "Continue with " + currentPlan.name}
                    </ShinyButton>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* Feature Breakdown Table */}
        <div className="mb-32">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-extrabold text-gray-900 dark:text-white mb-4">Feature Breakdown</h2>
            <p className="text-gray-600 dark:text-slate-400">Because we know you love details. No hidden terms.</p>
          </div>

          <div className="overflow-x-auto rounded-3xl border border-gray-100 dark:border-slate-700 bg-white dark:bg-slate-800 shadow-sm">
            <table className="w-full min-w-[800px] text-left border-collapse">
              <thead>
                <tr className="border-b border-gray-100 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/50">
                  <th className="p-6 text-xs font-bold text-gray-600 dark:text-slate-400 uppercase tracking-wider w-1/3">Feature</th>
                  <th className="p-6 text-sm font-bold text-gray-900 dark:text-white text-center">Starter</th>
                  <th className="p-6 text-sm font-bold text-primary text-center">Growth</th>
                  <th className="p-6 text-sm font-bold text-gray-900 dark:text-white text-center">Scale</th>
                  <th className="p-6 text-sm font-bold text-gray-900 dark:text-white text-center">Enterprise</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-muted text-sm">
                <tr className="hover:bg-slate-50 dark:hover:bg-slate-900/50 transition-colors">
                  <td className="p-6 font-semibold text-gray-900 dark:text-white">Payroll & Compliance</td>
                  <td className="p-6 text-center"><Check className="w-5 h-5 text-emerald-500 mx-auto" /></td>
                  <td className="p-6 text-center"><Check className="w-5 h-5 text-primary mx-auto" /></td>
                  <td className="p-6 text-center"><Check className="w-5 h-5 text-emerald-500 mx-auto" /></td>
                  <td className="p-6 text-center"><Check className="w-5 h-5 text-emerald-500 mx-auto" /></td>
                </tr>
                <tr className="hover:bg-slate-50 dark:hover:bg-slate-900/50 transition-colors">
                  <td className="p-6 font-semibold text-gray-900 dark:text-white">Attendance & Leave</td>
                  <td className="p-6 text-center"><Check className="w-5 h-5 text-emerald-500 mx-auto" /></td>
                  <td className="p-6 text-center"><Check className="w-5 h-5 text-primary mx-auto" /></td>
                  <td className="p-6 text-center"><Check className="w-5 h-5 text-emerald-500 mx-auto" /></td>
                  <td className="p-6 text-center"><Check className="w-5 h-5 text-emerald-500 mx-auto" /></td>
                </tr>
                <tr className="hover:bg-slate-50 dark:hover:bg-slate-900/50 transition-colors">
                  <td className="p-6 font-semibold text-gray-900 dark:text-white">Hiring & ATS</td>
                  <td className="p-6 text-center text-gray-600 dark:text-slate-400">—</td>
                  <td className="p-6 text-center"><Check className="w-5 h-5 text-primary mx-auto" /></td>
                  <td className="p-6 text-center"><Check className="w-5 h-5 text-emerald-500 mx-auto" /></td>
                  <td className="p-6 text-center"><Check className="w-5 h-5 text-emerald-500 mx-auto" /></td>
                </tr>
                <tr className="hover:bg-slate-50 dark:hover:bg-slate-900/50 transition-colors">
                  <td className="p-6 font-semibold text-gray-900 dark:text-white">Asset Management</td>
                  <td className="p-6 text-center text-gray-600 dark:text-slate-400">—</td>
                  <td className="p-6 text-center"><Check className="w-5 h-5 text-primary mx-auto" /></td>
                  <td className="p-6 text-center"><Check className="w-5 h-5 text-emerald-500 mx-auto" /></td>
                  <td className="p-6 text-center"><Check className="w-5 h-5 text-emerald-500 mx-auto" /></td>
                </tr>
                <tr className="hover:bg-slate-50 dark:hover:bg-slate-900/50 transition-colors">
                  <td className="p-6 font-semibold text-gray-900 dark:text-white">Performance & OKRs</td>
                  <td className="p-6 text-center text-gray-600 dark:text-slate-400">—</td>
                  <td className="p-6 text-center text-gray-600 dark:text-slate-400">—</td>
                  <td className="p-6 text-center"><Check className="w-5 h-5 text-emerald-500 mx-auto" /></td>
                  <td className="p-6 text-center"><Check className="w-5 h-5 text-emerald-500 mx-auto" /></td>
                </tr>
                <tr className="hover:bg-slate-50 dark:hover:bg-slate-900/50 transition-colors">
                  <td className="p-6 font-semibold text-gray-900 dark:text-white">Custom Workflows</td>
                  <td className="p-6 text-center text-gray-600 dark:text-slate-400">—</td>
                  <td className="p-6 text-center font-semibold text-primary">Limited</td>
                  <td className="p-6 text-center text-gray-600 dark:text-slate-400">Unlimited</td>
                  <td className="p-6 text-center text-gray-600 dark:text-slate-400">Unlimited</td>
                </tr>
                <tr className="hover:bg-slate-50 dark:hover:bg-slate-900/50 transition-colors">
                  <td className="p-6 font-semibold text-gray-900 dark:text-white">Data Residency</td>
                  <td className="p-6 text-center text-gray-600 dark:text-slate-400">India</td>
                  <td className="p-6 text-center font-semibold text-primary">India</td>
                  <td className="p-6 text-center text-gray-600 dark:text-slate-400">India</td>
                  <td className="p-6 text-center text-gray-600 dark:text-slate-400">India</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* HR Without the Hassle */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-gray-900 dark:text-white mb-6">
            HR Without the Hassle
          </h2>
          <p className="text-xl text-gray-600 dark:text-slate-400">
            We built A4 tool to give you back your time. Focus on your people, not your paperwork.
          </p>
        </div>

        {/* Value Proposition */}
        <div className="grid md:grid-cols-3 gap-8 mb-32 relative">
          <div className="bg-white dark:bg-slate-800 border border-gray-100 dark:border-slate-700 p-8 rounded-3xl hover:border-primary/30 transition-colors group shadow-sm">
            <div className="w-14 h-14 bg-rose-100 dark:bg-rose-900/30 text-rose-600 dark:text-rose-400 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <ShieldCheck className="w-7 h-7" />
            </div>
            <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-3">Zero Compliance Risk</h4>
            <p className="text-gray-600 dark:text-slate-400 leading-relaxed">
              Tired of worrying about PF/ESI deadlines? Our system auto-calculates and flags everything before it's too late. Sleep better at night.
            </p>
          </div>

          <div className="bg-white dark:bg-slate-800 border border-gray-100 dark:border-slate-700 p-8 rounded-3xl hover:border-primary/30 transition-colors group shadow-sm">
            <div className="w-14 h-14 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <Smartphone className="w-7 h-7" />
            </div>
            <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-3">Happy Employees</h4>
            <p className="text-gray-600 dark:text-slate-400 leading-relaxed">
              Give your team a modern mobile app to track leaves, view payslips, and claim expenses. A happy team is a productive team.
            </p>
          </div>

          <div className="bg-white dark:bg-slate-800 border border-gray-100 dark:border-slate-700 p-8 rounded-3xl hover:border-primary/30 transition-colors group shadow-sm">
            <div className="w-14 h-14 bg-amber-100 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <Zap className="w-7 h-7" />
            </div>
            <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-3">1-Click Everything</h4>
            <p className="text-gray-600 dark:text-slate-400 leading-relaxed">
              From payroll to onboarding, we've removed every unnecessary click. What used to take days now takes minutes. Literally.
            </p>
          </div>
        </div>

        {/* CTA Banner */}
        <div className="bg-primary/5 border border-primary/20 rounded-[2.5rem] p-10 md:p-16 text-center mb-0 relative overflow-hidden shadow-xl shadow-primary/5">

          <h2 className="text-3xl md:text-5xl font-extrabold text-gray-900 dark:text-white mb-6 relative z-10 max-w-3xl mx-auto leading-tight">
            Join 500+ Indian startups who have reclaimed their time.
          </h2>
          <p className="text-lg text-gray-600 dark:text-slate-400 mb-10 relative z-10">
            Your first 7 days are on us.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 relative z-10">
            <ShinyButton className="w-full sm:w-auto px-8 py-4 text-base rounded-xl">
              Start My Free Trial
            </ShinyButton>
            <button className="w-full sm:w-auto bg-[#E8F3FC] dark:bg-slate-900/50 text-gray-900 dark:text-white border border-gray-100 dark:border-slate-700 hover:border-primary/50 font-bold py-4 px-8 rounded-xl shadow-sm transition-all active:scale-[0.98]"
              onClick={() => {
                document.getElementById("demo")?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              Book a 15-Min Demo
            </button>
          </div>

          <div className="mt-12 flex flex-wrap justify-center gap-6 md:gap-12 text-sm font-semibold text-gray-600 dark:text-slate-400 relative z-10">
            <span className="flex items-center gap-2"><ShieldCheck className="w-5 h-5 text-primary" /> Bank-Grade Security</span>
            <span className="flex items-center gap-2"><Clock className="w-5 h-5 text-primary" /> 48-Hour Setup</span>
            <span className="flex items-center gap-2"><Check className="w-5 h-5 text-primary" /> Made for India</span>
          </div>
        </div>



      </div>
    </section>
  );
}

