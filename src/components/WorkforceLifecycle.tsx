"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  UserPlus, 
  Laptop, 
  Clock, 
  CreditCard, 
  ShieldCheck, 
  ArrowRight, 
  Database,
  Lock,
  RefreshCw,
  FileCheck
} from "lucide-react";

interface LifecycleStep {
  id: number;
  label: string;
  icon: any;
  actionTitle: string;
  actionDesc: string;
  dbTrigger: string;
  alertText: string;
}

const LIFECYCLE_STEPS: LifecycleStep[] = [
  {
    id: 1,
    label: "1. KYC & Onboarding",
    icon: UserPlus,
    actionTitle: "Paperless Verification",
    actionDesc: "New hire uploads PAN & Aadhaar details. Aadhaar eSign validates contracts, and UAN is checked against EPFO database.",
    dbTrigger: "INSERT INTO employees_table (status: 'pre_onboarded', kyc_verified: true)",
    alertText: "Auto-generates EPFO Form 11 & Gratuity Nominations."
  },
  {
    id: 2,
    label: "2. IT Asset Provision",
    icon: Laptop,
    actionTitle: "Hardware Tracking",
    actionDesc: "A company laptop serial number and Slack/Google account are assigned to the employee ID.",
    dbTrigger: "UPDATE assets_ledger SET status: 'assigned', user_id: 'EMP_108'",
    alertText: "SaaS accounts are automatically provisioned via API."
  },
  {
    id: 3,
    label: "3. Attendance & Rosters",
    icon: Clock,
    actionTitle: "Precise Sync",
    actionDesc: "Daily biometric swipes and mobile geofenced check-ins map directly to shift roster configurations.",
    dbTrigger: "CALCULATE daily_attendance (punch_in, punch_out) -> LOP_queue",
    alertText: "Detects late check-ins and schedules Loss of Pay (LOP) dynamically."
  },
  {
    id: 4,
    label: "4. Automated Payroll",
    icon: CreditCard,
    actionTitle: "Compliance Run",
    actionDesc: "A4Tool reconciles LOP, computes HRA tax-exemptions, and prepares the monthly salary register.",
    dbTrigger: "GENERATE ecr_ledger (epf_contribution, esic_monthly, tds_section_192)",
    alertText: "Creates ready-to-upload EPFO & ESIC text challans in 1-click."
  },
  {
    id: 5,
    label: "5. Offboarding FNF",
    icon: ShieldCheck,
    actionTitle: "Guaranteed Recovery",
    actionDesc: "During resignation notice, asset logs lock the final payout release until IT confirms hardware returns.",
    dbTrigger: "UPDATE exits_checklist SET asset_returned: true -> UNLOCK fnf_settlement",
    alertText: "Prevents asset leakage and guarantees tax compliance for exit audits."
  }
];

export default function WorkforceLifecycle() {
  const [activeStep, setActiveStep] = useState(1);
  const currentStep = LIFECYCLE_STEPS.find(s => s.id === activeStep) || LIFECYCLE_STEPS[0];
  const StepIcon = currentStep.icon;

  return (
    <section className="py-20 md:py-28 bg-background relative overflow-hidden border-b border-border-muted transition-colors duration-250">
      {/* Background visual indicators */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-80 h-80 bg-primary/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold text-primary uppercase tracking-widest bg-primary/5 border border-primary/10 px-3 py-1 rounded-full">
            Workforce Lifecycle Visualization
          </span>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground mt-4 mb-4">
            A Unified Ledger for the Entire Employee Lifecycle
          </h2>
          <p className="text-base text-text-muted">
            Stitching together siloed HR software leads to manual errors and compliance risks. Watch how events cascade across a single database from Day-1 to exit.
          </p>
        </div>

        {/* Step Indicator Row */}
        <div className="max-w-5xl mx-auto mb-12 border border-border-muted rounded-2xl bg-card p-2 md:p-3 shadow-xs">
          <div className="flex flex-col md:flex-row items-stretch justify-between gap-1 md:gap-2">
            {LIFECYCLE_STEPS.map((step) => {
              const Icon = step.icon;
              const isActive = step.id === activeStep;
              
              return (
                <button
                  key={step.id}
                  onClick={() => setActiveStep(step.id)}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl text-left text-xs md:text-sm font-bold transition-all relative ${
                    isActive 
                      ? "bg-primary text-white shadow-md shadow-primary/10" 
                      : "hover:bg-background text-text-muted hover:text-foreground"
                  } flex-1 cursor-pointer`}
                >
                  <Icon className={`w-4 h-4 shrink-0 ${isActive ? "text-white" : "text-text-muted"}`} />
                  <span>{step.label}</span>
                  {isActive && (
                    <motion.div 
                      layoutId="activeIndicator"
                      className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-primary rounded-full hidden md:block"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Detailed Lifecycle Visualization Board */}
        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left panel: Description & database triggers */}
          <div className="lg:col-span-7 border border-border-muted rounded-2xl p-6 md:p-8 bg-card flex flex-col justify-between shadow-xs">
            <div className="space-y-6">
              <div className="flex items-center gap-2 text-primary font-bold text-xs uppercase tracking-wide">
                <StepIcon className="w-5 h-5" />
                <span>Stage {currentStep.id}: {currentStep.actionTitle}</span>
              </div>
              
              <h3 className="text-xl font-bold text-foreground">
                {currentStep.actionTitle} in Actions
              </h3>
              
              <p className="text-sm md:text-base text-text-muted leading-relaxed">
                {currentStep.actionDesc}
              </p>

              {/* Database Logs Console Mockup */}
              <div className="bg-slate-950 rounded-xl p-4 font-mono text-[11px] text-slate-400 space-y-1.5 border border-slate-900 shadow-inner">
                <div className="flex items-center justify-between text-slate-600 border-b border-slate-900 pb-1.5 mb-2">
                  <span className="flex items-center gap-1"><Database className="w-3 h-3" /> Ledger Event Log</span>
                  <span className="text-[9px] uppercase font-bold text-emerald-500">Live Commit</span>
                </div>
                <div className="text-blue-400 font-bold">// Triggering database ledger cascade...</div>
                <div className="text-slate-200 overflow-x-auto whitespace-pre-wrap">{currentStep.dbTrigger}</div>
                <div className="text-slate-600">Event status: 200 OK (0.04ms)</div>
              </div>
            </div>

            <div className="mt-8 pt-4 border-t border-border-muted flex items-start gap-2.5 text-xs text-text-muted">
              <FileCheck className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
              <span className="font-semibold text-foreground">{currentStep.alertText}</span>
            </div>
          </div>

          {/* Right panel: compliance ledger output and simulator */}
          <div className="lg:col-span-5 border border-border-muted rounded-2xl p-6 bg-card flex flex-col justify-between shadow-xs relative overflow-hidden">
            <div className="space-y-4">
              <div className="flex items-center justify-between pb-2 border-b border-border-muted">
                <span className="text-xs font-bold text-text-muted uppercase">Statutory Monitor</span>
                <span className="px-2 py-0.5 bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 rounded text-[10px] font-bold">
                  Auto Triggered
                </span>
              </div>

              {/* Simulated UI details for each state */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeStep}
                  initial={{ opacity: 0, x: 15 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -15 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-4"
                >
                  {activeStep === 1 && (
                    <div className="space-y-3">
                      <div className="p-3.5 border border-border-muted bg-background rounded-xl">
                        <span className="text-[10px] font-bold text-text-muted uppercase">Contract Sign Check</span>
                        <div className="text-xs font-bold text-foreground mt-1">Aadhaar Verification Success</div>
                        <div className="w-full bg-border-muted h-1 rounded-full mt-2 overflow-hidden">
                          <div className="bg-emerald-500 h-full w-full" />
                        </div>
                      </div>
                      <div className="p-3.5 border border-border-muted bg-background rounded-xl">
                        <span className="text-[10px] font-bold text-text-muted uppercase">EPFO Portal Sync</span>
                        <div className="text-xs font-bold text-foreground mt-1">UAN verified and registered</div>
                      </div>
                    </div>
                  )}

                  {activeStep === 2 && (
                    <div className="space-y-3">
                      <div className="p-3.5 border border-border-muted bg-background rounded-xl">
                        <span className="text-[10px] font-bold text-text-muted uppercase font-mono">Serial: SL-MCB-108A</span>
                        <div className="text-xs font-bold text-foreground mt-1">MacBook Pro M3 assigned</div>
                        <span className="inline-block mt-2 text-[9px] font-bold text-primary bg-primary/10 px-2 py-0.5 rounded">
                          Linked to Employee ID
                        </span>
                      </div>
                      <div className="p-3.5 border border-border-muted bg-background rounded-xl">
                        <span className="text-[10px] font-bold text-text-muted uppercase font-mono">AD Access Code</span>
                        <div className="text-xs font-bold text-foreground mt-1">Google Workspace setup: OK</div>
                      </div>
                    </div>
                  )}

                  {activeStep === 3 && (
                    <div className="space-y-3">
                      <div className="p-3 border border-border-muted bg-background rounded-xl flex items-center justify-between">
                        <div>
                          <span className="text-[10px] text-text-muted block">Office Biometric Log</span>
                          <span className="text-xs font-bold text-foreground">09:00 AM Punch-in</span>
                        </div>
                        <span className="text-emerald-500 text-xs font-bold">On Time</span>
                      </div>
                      <div className="p-3 border border-border-muted bg-background rounded-xl flex items-center justify-between">
                        <div>
                          <span className="text-[10px] text-text-muted block">Grace Period Limit</span>
                          <span className="text-xs font-bold text-foreground">15 Mins Grace</span>
                        </div>
                        <span className="text-text-muted text-xs font-mono">Rules Active</span>
                      </div>
                    </div>
                  )}

                  {activeStep === 4 && (
                    <div className="space-y-3">
                      <div className="p-3 border border-border-muted bg-background rounded-xl flex justify-between items-center">
                        <span className="text-xs text-text-muted">Net CTC Calculated</span>
                        <span className="font-bold text-foreground text-sm">₹1,45,000.00</span>
                      </div>
                      <div className="p-3 border border-border-muted bg-background rounded-xl flex justify-between items-center">
                        <span className="text-xs text-text-muted">EPF Contribution (12%)</span>
                        <span className="font-bold text-foreground text-sm">₹1,800.00</span>
                      </div>
                    </div>
                  )}

                  {activeStep === 5 && (
                    <div className="space-y-3">
                      <div className="p-3 border border-border-muted bg-background rounded-xl flex justify-between items-center">
                        <span className="text-xs text-text-muted">Exit Clearance Check</span>
                        <span className="text-red-500 text-xs font-bold">LOCKED</span>
                      </div>
                      <div className="p-3 border border-border-muted bg-background rounded-xl text-xs text-text-muted leading-relaxed">
                        Notice clearance requires verified handback of <strong className="text-foreground">SL-MCB-108A</strong> before final salary register approval.
                      </div>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="mt-8 pt-4 border-t border-border-muted text-center">
              <button 
                onClick={() => setActiveStep(prev => (prev === 5 ? 1 : prev + 1))}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-foreground text-background font-bold text-xs hover:opacity-90 transition-opacity w-full justify-center cursor-pointer"
              >
                <span>Simulate Next Step</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
