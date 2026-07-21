"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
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
    label: "Step 01: Setup",
    icon: UserPlus,
    actionTitle: "Add Your Company & Employees",
    actionDesc: "Set up your organization, departments, and import your employee data in minutes.",
    dbTrigger: "INSERT INTO organizations (status: 'active', import: 'complete')",
    alertText: "Company and employee records initialized instantly."
  },
  {
    id: 2,
    label: "Step 02: Configure",
    icon: ShieldCheck,
    actionTitle: "Set Up Payroll & Compliance",
    actionDesc: "Configure salary structures, tax rules, and compliance settings for your states.",
    dbTrigger: "UPDATE payroll_rules SET tax_regime: 'new', pf_enabled: true",
    alertText: "Compliance and tax rules mapped automatically."
  },
  {
    id: 3,
    label: "Step 03: Automate",
    icon: RefreshCw,
    actionTitle: "Automate HR Operations",
    actionDesc: "Turn on automated payroll, compliance tracking, leave management, and more.",
    dbTrigger: "ENABLE automated_workflows (payroll, compliance, attendance)",
    alertText: "Operations are now running on autopilot."
  },
  {
    id: 4,
    label: "Step 04: Dashboard",
    icon: Laptop,
    actionTitle: "Track Everything from One Dashboard",
    actionDesc: "Monitor payroll, compliance, attendance, and employee metrics — all in real time.",
    dbTrigger: "SELECT * FROM real_time_metrics -> render_dashboard()",
    alertText: "Real-time visibility across all HR modules."
  }
];

/* ── Animation variants ── */
const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.1 } },
};
const staggerItem = {
  hidden: { opacity: 0, x: -30, scale: 0.93 },
  visible: { opacity: 1, x: 0, scale: 1, transition: { type: "spring" as const, stiffness: 260, damping: 20, mass: 0.8 } },
};
const panelVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.96 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { type: "spring" as const, stiffness: 200, damping: 22, delay: 0.3 } },
};
const contentSpring = { type: "spring" as const, stiffness: 300, damping: 24, mass: 0.7 };
const detailStagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.07, delayChildren: 0.05 } },
};
const detailItem = {
  hidden: { opacity: 0, y: 14 },
  visible: { opacity: 1, y: 0, transition: contentSpring },
};

export default function WorkforceLifecycle() {
  const [activeStep, setActiveStep] = useState(1);
  const currentStep = LIFECYCLE_STEPS.find(s => s.id === activeStep) || LIFECYCLE_STEPS[0];
  const StepIcon = currentStep.icon;
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-80px" });

  return (
    <section className="py-16 md:py-24 bg-[#E8F3FC] dark:bg-slate-900/50 relative overflow-hidden transition-colors duration-250">
      {/* Background visual indicators */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-80 h-80 bg-blue-400/20 dark:bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10" ref={sectionRef}>
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold text-[#0A66C2] dark:text-blue-400 uppercase tracking-widest bg-blue-50 dark:bg-blue-500/10 border border-blue-100 dark:border-blue-500/20 px-3 py-1 rounded-full">
            Simple Setup
          </span>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-gray-900 dark:text-white mt-4 mb-4">
            Up and Running in 4 Steps
          </h2>
          <p className="text-base text-gray-600 dark:text-slate-400">
            No complex onboarding. No weeks of setup. Just results.
          </p>
        </div>

        {/* Step Indicator Row */}
        <motion.div
          className="max-w-5xl mx-auto mb-12 border border-gray-100 dark:border-slate-700 rounded-[2rem] bg-white dark:bg-slate-800 p-2 md:p-3 shadow-sm"
          variants={staggerContainer}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
            {LIFECYCLE_STEPS.map((step) => {
              const Icon = step.icon;
              const isActive = step.id === activeStep;
              
              return (
                <motion.button
                  key={step.id}
                  variants={staggerItem}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => setActiveStep(step.id)}
                  className={`flex flex-col lg:flex-row items-center lg:items-center justify-center lg:justify-center gap-2 lg:gap-3 px-4 py-3 rounded-full text-center text-[11px] lg:text-sm font-bold transition-colors relative h-full w-full ${
                    isActive 
                      ? "bg-[#0A66C2] text-white shadow-md" 
                      : "hover:bg-gray-50 dark:hover:bg-slate-700/50 text-gray-500 dark:text-slate-400 hover:text-gray-900 dark:hover:text-white"
                  } cursor-pointer`}
                >
                  <Icon className={`w-4 h-4 shrink-0 ${isActive ? "text-white" : "text-gray-500 dark:text-slate-400"}`} />
                  <span>{step.label}</span>
                </motion.button>
              );
            })}
          </div>
        </motion.div>

        {/* Detailed Lifecycle Visualization Board */}
        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left panel: Description & database triggers */}
          <motion.div
            className="lg:col-span-7 border border-gray-100 dark:border-slate-700 rounded-[2rem] p-6 md:p-8 bg-white dark:bg-slate-800 flex flex-col justify-between shadow-xl min-h-[420px]"
            variants={panelVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
          >
            <AnimatePresence mode="popLayout">
              <motion.div
                key={currentStep.id + "-left"}
                className="space-y-6"
                variants={detailStagger}
                initial="hidden"
                animate="visible"
                exit="hidden"
              >
                <motion.div className="flex items-center gap-2 text-[#0A66C2] dark:text-blue-400 font-bold text-xs uppercase tracking-wide" variants={detailItem}>
                  <motion.div
                    key={currentStep.id + "-icon"}
                    initial={{ rotate: -90, scale: 0.5, opacity: 0 }}
                    animate={{ rotate: 0, scale: 1, opacity: 1 }}
                    transition={{ type: "spring", stiffness: 350, damping: 15 }}
                  >
                    <StepIcon className="w-5 h-5" />
                  </motion.div>
                  <span>Stage {currentStep.id}: {currentStep.actionTitle}</span>
                </motion.div>
                
                <motion.h3 className="text-xl font-bold text-gray-900 dark:text-white" variants={detailItem}>
                  {currentStep.actionTitle} in Actions
                </motion.h3>
                
                <motion.p className="text-sm md:text-base text-gray-600 dark:text-slate-400 leading-relaxed" variants={detailItem}>
                  {currentStep.actionDesc}
                </motion.p>

                {/* Database Logs Console Mockup */}
                <motion.div className="bg-slate-950 rounded-xl p-4 font-mono text-[11px] text-slate-400 space-y-1.5 border border-slate-900 shadow-inner" variants={detailItem}>
                  <div className="flex items-center justify-between text-slate-600 border-b border-slate-900 pb-1.5 mb-2">
                    <span className="flex items-center gap-1"><Database className="w-3 h-3" /> Ledger Event Log</span>
                    <span className="text-[9px] uppercase font-bold text-emerald-500">Live Commit</span>
                  </div>
                  <div className="text-blue-400 font-bold">// Triggering database ledger cascade...</div>
                  <div className="text-slate-200 overflow-x-auto whitespace-pre-wrap">{currentStep.dbTrigger}</div>
                  <div className="text-slate-600">Event status: 200 OK (0.04ms)</div>
                </motion.div>
              </motion.div>
            </AnimatePresence>

            <motion.div className="mt-8 pt-4 border-t border-gray-100 dark:border-slate-700 flex items-start gap-2.5 text-xs text-gray-500 dark:text-slate-400" variants={detailItem}>
              <FileCheck className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
              <span className="font-semibold text-gray-900 dark:text-white">{currentStep.alertText}</span>
            </motion.div>
          </motion.div>

          {/* Right panel: compliance ledger output and simulator */}
          <motion.div
            className="lg:col-span-5 border border-gray-100 dark:border-slate-700 rounded-[2rem] p-6 bg-white dark:bg-slate-800 flex flex-col justify-between shadow-xl relative overflow-hidden"
            variants={{ hidden: { opacity: 0, y: 30, scale: 0.96 }, visible: { opacity: 1, y: 0, scale: 1, transition: { type: "spring" as const, stiffness: 200, damping: 22, delay: 0.45 } } }}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between pb-2 border-b border-gray-100 dark:border-slate-700">
                <span className="text-xs font-bold text-gray-500 dark:text-slate-400 uppercase">Statutory Monitor</span>
                <span className="px-2 py-0.5 bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 rounded text-[10px] font-bold">
                  Auto Triggered
                </span>
              </div>

              {/* Simulated UI details for each state */}
              <AnimatePresence mode="popLayout">
                <motion.div
                  key={activeStep}
                  initial={{ opacity: 0, x: 18, scale: 0.97 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{ opacity: 0, x: -12, scale: 0.97 }}
                  transition={contentSpring}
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

            <div className="mt-8 pt-4 border-t border-gray-100 dark:border-slate-700 text-center">
              <button 
                onClick={() => setActiveStep(prev => (prev === 4 ? 1 : prev + 1))}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gray-900 dark:bg-white text-white dark:text-slate-900 font-bold text-xs hover:opacity-90 transition-opacity w-full justify-center cursor-pointer"
              >
                <span>Simulate Next Step</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
}
