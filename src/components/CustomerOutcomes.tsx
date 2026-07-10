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
    <section className="py-8 md:py-12 bg-background border-b border-border-muted transition-colors duration-250">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold text-primary uppercase tracking-widest bg-primary/5 border border-primary/10 px-3 py-1 rounded-full">
            Measurable Performance
          </span>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground mt-4 mb-4">
            Hard Metrics. Zero Marketing Fluff.
          </h2>
          <p className="text-base text-text-muted">
            We measure success in minutes saved, penalties prevented, and compliance accuracy achieved. Here is the operational impact verified by actual companies.
          </p>
        </div>

        {/* Visual Showcase: 2-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* LEFT COLUMN: Interactive ROI / Savings Calculator */}
          <div className="lg:col-span-7 border border-border-muted rounded-2xl p-6 md:p-8 bg-card flex flex-col justify-between shadow-xs">
            <div>
              <div className="flex items-center justify-between mb-6 pb-2 border-b border-border-muted">
                <div className="flex items-center gap-2">
                  <Clock className="w-5 h-5 text-primary" />
                  <span className="text-xs font-bold text-foreground uppercase tracking-wider">Audit & Operations Calculator</span>
                </div>
                <span className="text-[10px] text-text-muted font-mono">Live ROI Simulator</span>
              </div>

              <h3 className="text-lg font-bold text-foreground mb-2">
                Calculate your HR workload & Audit preparation savings
              </h3>
              <p className="text-xs md:text-sm text-text-muted leading-relaxed mb-6">
                Drag the slider to match your current employee head count in India. See how much time you save on payroll, compliance validation, and onboarding audits.
              </p>

              {/* Slider Input */}
              <div className="space-y-3 p-4 bg-background border border-border-muted rounded-xl mb-6">
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-1 sm:gap-0">
                  <span className="text-[10px] md:text-xs font-bold text-foreground uppercase tracking-wider">Employee Count</span>
                  <span className="text-base md:text-lg font-extrabold text-primary">{teamSize} Employees</span>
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
                <div className="flex justify-between text-[10px] text-text-muted">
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
                    <span className="text-text-muted font-semibold">Legacy Tools & Spreadsheets <span className="hidden sm:inline">(Audit Prep time)</span></span>
                    <span className="font-bold text-red-500">{legacyHours} Hours / month</span>
                  </div>
                  <div className="w-full h-2.5 bg-border-muted rounded-full overflow-hidden">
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
                    <span className="text-foreground font-bold">A4Tool Platform <span className="hidden sm:inline">(Sync Database)</span></span>
                    <span className="font-bold text-emerald-500">{a4toolHours} Hours / month</span>
                  </div>
                  <div className="w-full h-2.5 bg-border-muted rounded-full overflow-hidden">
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
            <div className="grid grid-cols-2 gap-4 mt-8 pt-6 border-t border-border-muted">
              <div className="p-4 bg-background border border-border-muted rounded-xl">
                <span className="text-[10px] font-bold text-text-muted uppercase block">Total Hours Saved</span>
                <div className="text-2xl font-extrabold text-foreground mt-1">{hoursSaved} Hrs / yr</div>
                <p className="text-[10px] text-text-muted mt-1 leading-tight">Freed up for strategic talent acquisitions</p>
              </div>

              <div className="p-4 bg-foreground text-background rounded-xl">
                <span className="text-[10px] font-bold text-background/80 uppercase block">Estimated Compliance Cost Saved</span>
                <div className="text-2xl font-extrabold text-primary mt-1">₹{(costSaved * 12).toLocaleString()}</div>
                <p className="text-[10px] text-background/70 mt-1 leading-tight font-medium">Pre-calculated penalties and labor defaults avoided</p>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Outcome Cards */}
          <div className="lg:col-span-5 space-y-6 flex flex-col justify-between">
            {[
              {
                metric: "99.9%",
                title: "Statutory Payroll Accuracy",
                desc: "Statutory deductions (PF ECR, ESIC Challans, PT tabs) computed and validated automatically without external check sheets.",
                icon: ShieldCheck,
                color: "text-primary bg-primary/5 border-primary/10"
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
                color: "text-foreground bg-foreground/5 border-border-muted"
              }
            ].map((outcome, idx) => {
              const Icon = outcome.icon;
              return (
                <div 
                  key={idx}
                  className="p-5 rounded-2xl border border-border-muted bg-card flex gap-4 items-start shadow-xs"
                >
                  <div className={`p-3 rounded-xl shrink-0 border ${outcome.color}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="flex items-baseline gap-2">
                      <span className="text-2xl font-extrabold text-foreground">{outcome.metric}</span>
                      <h4 className="font-bold text-foreground text-sm">{outcome.title}</h4>
                    </div>
                    <p className="text-xs md:text-sm text-text-muted leading-relaxed mt-1.5">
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
