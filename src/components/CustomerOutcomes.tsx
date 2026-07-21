"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  BarChart3,
  Clock,
  ShieldCheck,
  CheckCircle2
} from "lucide-react";

export default function CustomerOutcomes() {
  // Slider state for Audit Prep Time
  const [teamSize, setTeamSize] = useState(150);

  // Calculation outputs based on team size
  const legacyHours = Math.round(teamSize * 0.15); // e.g. 150 employees = 22.5 hours
  const a4toolHours = Math.round(teamSize * 0.02); // e.g. 150 employees = 3 hours
  const hoursSaved = legacyHours - a4toolHours;
  const costSaved = hoursSaved * 800; // Assume avg wage ₹800/hr for HR/Legal team

  return (
    <section className="py-8 md:py-12 bg-[#E8F3FC] dark:bg-slate-900/50 transition-colors duration-250">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold text-[#0A66C2] dark:text-blue-400 uppercase tracking-widest bg-blue-50 dark:bg-blue-500/10 border border-blue-100 dark:border-blue-500/20 px-3 py-1 rounded-full">
            Measurable Performance
          </span>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-gray-900 dark:text-white mt-4 mb-4">
            Hard Metrics. Zero Marketing Fluff.
          </h2>
          <p className="text-base text-gray-600 dark:text-slate-400">
            We measure success in minutes saved, penalties prevented, and compliance accuracy achieved. Here is the operational impact verified by actual companies.
          </p>
        </div>

        {/* Visual Showcase: 2-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:items-stretch">

          {/* LEFT COLUMN: Interactive ROI / Savings Calculator */}
          <div className="lg:col-span-7 border border-gray-100 dark:border-slate-700 rounded-[2rem] p-6 md:p-8 bg-white dark:bg-slate-800 flex flex-col justify-between shadow-xs">
            <div>
              <div className="flex items-center justify-between mb-6 pb-2 border-b border-gray-100 dark:border-slate-700">
                <div className="flex items-center gap-2">
                  <Clock className="w-5 h-5 text-[#0A66C2] dark:text-blue-400" />
                  <span className="text-xs font-bold text-gray-900 dark:text-white uppercase tracking-wider">Audit & Operations Calculator</span>
                </div>
                <span className="text-[10px] text-gray-600 dark:text-slate-400 font-mono">Live ROI Simulator</span>
              </div>

              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                Calculate your HR workload & Audit preparation savings
              </h3>
              <p className="text-xs md:text-sm text-gray-600 dark:text-slate-400 leading-relaxed mb-6">
                Drag the slider to match your current employee head count in India. See how much time you save on payroll, compliance validation, and onboarding audits.
              </p>

              {/* Slider Input */}
              <div className="space-y-3 p-4 bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-700 rounded-xl mb-6">
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-1 sm:gap-0">
                  <span className="text-[10px] md:text-xs font-bold text-gray-900 dark:text-white uppercase tracking-wider">Employee Count</span>
                  <span className="text-base md:text-lg font-extrabold text-[#0A66C2] dark:text-blue-400">{teamSize} Employees</span>
                </div>
                <input
                  type="range"
                  min="20"
                  max="1000"
                  step="10"
                  value={teamSize}
                  onChange={(e) => setTeamSize(Number(e.target.value))}
                  className="w-full h-2 rounded-lg cursor-pointer accent-primary"
                />
                <div className="flex justify-between text-[10px] text-gray-600 dark:text-slate-400">
                  <span>20</span>
                  <span>500</span>
                  <span>1000+</span>
                </div>
              </div>

              {/* Comparison Visual Bars */}
              <div className="space-y-4">
                {/* Legacy */}
                <div className="space-y-1.5">
                  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center text-xs gap-1 sm:gap-0">
                    <span className="text-gray-600 dark:text-slate-400 font-semibold">Legacy Tools & Spreadsheets <span className="hidden sm:inline">(Audit Prep time)</span></span>
                    <span className="font-bold text-red-500">{legacyHours} Hours / month</span>
                  </div>
                  <div className="w-full h-2.5 bg-gray-100 dark:bg-slate-700 rounded-full overflow-hidden">
                    <motion.div
                      className="h-full bg-red-400"
                      animate={{ width: `${Math.min((legacyHours / 150) * 100, 100)}%` }}
                      transition={{ type: "spring", stiffness: 400, damping: 30 }}
                    />
                  </div>
                </div>

                {/* A4Tool */}
                <div className="space-y-1.5">
                  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center text-xs gap-1 sm:gap-0">
                    <span className="text-gray-900 dark:text-white font-bold">A4Tool Platform <span className="hidden sm:inline">(Sync Database)</span></span>
                    <span className="font-bold text-emerald-500">{a4toolHours} Hours / month</span>
                  </div>
                  <div className="w-full h-2.5 bg-gray-100 dark:bg-slate-700 rounded-full overflow-hidden">
                    <motion.div
                      className="h-full bg-emerald-500"
                      animate={{ width: `${Math.min((a4toolHours / 150) * 100, 100)}%` }}
                      transition={{ type: "spring", stiffness: 400, damping: 30 }}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Savings Output Cards */}
            <div className="grid grid-cols-2 gap-4 mt-8 pt-6 border-t border-gray-100 dark:border-slate-700">
              <div className="p-4 bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-700 rounded-xl">
                <span className="text-[10px] font-bold text-gray-600 dark:text-slate-400 uppercase block">Total Hours Saved</span>
                <div className="text-2xl font-extrabold text-gray-900 dark:text-white mt-1">{hoursSaved} Hrs / yr</div>
                <p className="text-[10px] text-gray-600 dark:text-slate-400 mt-1 leading-tight">Freed up for strategic talent acquisitions</p>
              </div>

              <div className="p-4 bg-blue-50 dark:bg-blue-500/10 border border-blue-100 dark:border-blue-500/20 rounded-xl">
                <span className="text-[10px] font-bold text-[#0A66C2] dark:text-blue-400 uppercase block">Estimated Compliance Cost Saved</span>
                <div className="text-2xl font-extrabold text-[#0A66C2] dark:text-blue-400 mt-1">₹{(costSaved * 12).toLocaleString()}</div>
                <p className="text-[10px] text-gray-600 dark:text-slate-400 mt-1 leading-tight font-medium">Pre-calculated penalties and labor defaults avoided</p>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Outcome Cards */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            {[
              {
                metric: "99.9%",
                title: "Statutory Payroll Accuracy",
                desc: "Statutory deductions (PF ECR, ESIC Challans, PT tabs) computed and validated automatically without external check sheets.",
                icon: ShieldCheck,
                color: "text-[#0A66C2] dark:text-blue-400 bg-blue-50 dark:bg-blue-500/10 border-blue-100 dark:border-blue-500/20"
              },
              {
                metric: "100%",
                title: "On-Time Compliance Submissions",
                desc: "Never miss the 15th-of-the-month PF/ESI deposit deadlines. Automated alerts and direct gateway ECR filings keep you safe.",
                icon: CheckCircle2,
                color: "text-emerald-500 bg-emerald-500/5 border-emerald-500/10"
              },
              {
                metric: "75%",
                title: "Reduced Administrative Burden",
                desc: "Self-service onboarding, computerized HRA submission validation, and IT hardware auto-routing eliminate repetitive paperwork.",
                icon: BarChart3,
                color: "text-gray-900 dark:text-white bg-gray-100 dark:bg-slate-700/50 border-gray-200 dark:border-slate-600"
              }
            ].map((outcome, idx) => {
              const Icon = outcome.icon;
              return (
                <div
                  key={idx}
                  className="flex-1 p-6 md:p-8 rounded-[2rem] border border-gray-100 dark:border-slate-700 bg-white dark:bg-slate-800 flex gap-4 items-center shadow-xs"
                >
                  <div className={`p-3 rounded-xl shrink-0 border ${outcome.color}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="flex items-baseline gap-2">
                      <span className="text-2xl font-extrabold text-gray-900 dark:text-white">{outcome.metric}</span>
                      <h4 className="font-bold text-gray-900 dark:text-white text-sm">{outcome.title}</h4>
                    </div>
                    <p className="text-xs md:text-sm text-gray-600 dark:text-slate-400 leading-relaxed mt-1.5">
                      {outcome.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}
