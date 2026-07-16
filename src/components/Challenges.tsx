"use client";

import { motion } from "framer-motion";
import { ModuleKey } from "./Onboarding";
import { CustomShapeCard } from "./CustomShapeCard";
import {
  AlertTriangle,
  Clock,
  FileText,
  HelpCircle,
  FolderLock,
  UserMinus,
  FileWarning,
  Sparkles,
  TrendingDown,
  MessageSquareOff,
  HeartCrack,
  Target
} from "lucide-react";

interface ChallengesProps {
  activeSelections: ModuleKey[];
  showOnlyPriority?: boolean;
}

interface ChallengeItem {
  id: string;
  category: ModuleKey;
  title: string;
  context: string;
  consequence: string;
  penalty: string;
  icon: any;
}

const CHALLENGES: ChallengeItem[] = [
  {
    id: "payroll-restruct",
    category: "payroll",
    title: "Payroll Restructuring Crisis",
    context: "Struggling with the 50% basic salary rule? New labour laws changed salary structures - most HR teams are still guessing how to restructure.",
    consequence: "Labour Code Risk,  high attrition, and employee dissatisfaction",
    penalty: "HR teams waste hours fixing salary errors every month",
    icon: FileText
  },
  {
    id: "tds-confusion",
    category: "payroll",
    title: "TDS & Tax Mismanagement",
    context: "Incorrect monthly deductions and the chaos of switching between old vs new tax regimes. Last-minute declarations shouldn't be your year-end nightmare.",
    consequence: "Financial Stress",
    penalty: "Leads to employee distrust and compliance risk",
    icon: FileWarning
  },
  {
    id: "labour-code",
    category: "payroll",
    title: "Missed Compliance Deadlines",
    context: "PF, ESI, PT, LWF - too many deadlines across too many states.",
    consequence: "Legal Risk",
    penalty: "One missed deadline = penalties and legal trouble",
    icon: AlertTriangle
  },
  {
    id: "audit-stress",
    category: "payroll",
    title: "Audit & Documentation Stress",
    context: "Missing documents, scattered records, and last-minute panic during audits.",
    consequence: "Audit Pressure",
    penalty: "Days wasted gathering documents every quarter",
    icon: FolderLock
  },
  {
    id: "time-theft",
    category: "attendance",
    title: "Time Theft & Ghost Workers",
    context: "Without biometric or geofenced tracking, manual registers and proxy check-ins inflate wage bills and create payroll discrepancies.",
    consequence: "Payroll Leakage",
    penalty: "Companies lose 3-5% of total payroll to untracked time",
    icon: Clock
  },
  {
    id: "asset-leakage",
    category: "assets",
    title: "Asset Visibility",
    context: "Laptops, phones, and equipment aren't tracked. Assets go missing at exit.",
    consequence: "Resource Loss",
    penalty: "Companies lose lakhs in unrecovered assets",
    icon: FolderLock
  },
  {
    id: "fnf-settlements",
    category: "recruitment",
    title: "FNF Settlement Errors",
    context: "Incorrect FNF calculations and delays in exit settlements lead to legal disputes and poor employer branding.",
    consequence: "Exit Friction",
    penalty: "Ex-employees chase HR for months",
    icon: UserMinus
  },
  {
    id: "remote-onboarding",
    category: "recruitment",
    title: "Fragmented Onboarding",
    context: "Offer letters, document collection, and Day 1 setup run on disconnected workflows.",
    consequence: "Talent Stability",
    penalty: "Poor first impressions hurt retention",
    icon: HelpCircle
  },
  {
    id: "no-review-cycle",
    category: "performance",
    title: "Missing Performance Reviews",
    context: "Without structured review cycles, promotions and appraisals are driven by recency bias and manager gut-feel rather than objective data.",
    consequence: "Talent Attrition",
    penalty: "Top performers leave when growth feels invisible",
    icon: TrendingDown
  },
  {
    id: "goal-misalignment",
    category: "performance",
    title: "Goal & OKR Misalignment",
    context: "Individual goals aren't connected to team or company objectives. Managers can't track progress, and employees don't know what success looks like.",
    consequence: "Productivity Loss",
    penalty: "Teams work hard on the wrong things every quarter",
    icon: Target
  },
  {
    id: "employee-disengagement",
    category: "experience",
    title: "Silent Employee Disengagement",
    context: "No pulse surveys, no feedback channels, no sentiment tracking. By the time HR knows morale is low, resignations have already started.",
    consequence: "Hidden Turnover Risk",
    penalty: "Replacing one employee costs 6-9 months of their salary",
    icon: HeartCrack
  },
  {
    id: "helpdesk-chaos",
    category: "experience",
    title: "HR Helpdesk Black Hole",
    context: "Employee queries about payslips, leave balance, and policies are handled via scattered WhatsApp messages and emails with no tracking or SLA.",
    consequence: "HR Overload",
    penalty: "HR spends 40% of time answering repetitive queries",
    icon: MessageSquareOff
  }
];

export default function Challenges({ activeSelections, showOnlyPriority }: ChallengesProps) {
  // Sort challenges so that the selected categories come first
  const sortedChallenges = [...CHALLENGES].sort((a, b) => {
    const aSelected = activeSelections.includes(a.category);
    const bSelected = activeSelections.includes(b.category);
    if (aSelected && !bSelected) return -1;
    if (!aSelected && bSelected) return 1;
    return 0;
  });

  const displayedChallenges = showOnlyPriority
    ? sortedChallenges.filter((item) => activeSelections.includes("complete") || activeSelections.includes(item.category))
    : sortedChallenges;

  return (
    <section id="challenges" className="py-8 md:py-12 bg-background border-y border-border-muted transition-colors duration-250">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold text-primary uppercase tracking-widest bg-primary/5 border border-primary/10 px-3 py-1 rounded-full">
            Real Business Friction
          </span>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground mt-4 mb-4">
            Operations Are Easy—Until Scale Breaks the Spreadsheet.
          </h2>
          <p className="text-base text-text-muted">
            Managing people operations in India means dealing with complex tax rules, rigid statutory deadlines, and fragmented data systems. Here are the penalties of running legacy processes:
          </p>
        </div>

        {/* Challenge Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" style={{ perspective: "1000px" }}>
          {displayedChallenges.map((item, index) => {
            const isRelevant = activeSelections.includes("complete") || activeSelections.includes(item.category);
            const Icon = item.icon;
            const col = index % 3;
            const initX = col === 0 ? -50 : col === 2 ? 50 : 0;
            const initY = col === 1 ? -40 : 40;
            const initRotate = col === 0 ? -4 : col === 2 ? 4 : 0;

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: initX, y: initY, scale: 0.88, rotate: initRotate }}
                whileInView={{ opacity: 1, x: 0, y: 0, scale: 1, rotate: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ type: "spring", stiffness: 220, damping: 22, delay: index * 0.08 }}
              >
                <CustomShapeCard isRelevant={isRelevant} className="h-full">
                  {isRelevant && (
                    <motion.div
                      initial={{ opacity: 0, x: 20, scale: 0.8 }}
                      whileInView={{ opacity: 1, x: 0, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ type: "spring", stiffness: 300, damping: 18, delay: 0.2 + index * 0.08 }}
                      className="absolute top-0 right-0 bg-[#0183FF] text-white text-[10px] font-bold uppercase tracking-wider px-3 py-1.5 rounded-bl-lg rounded-tr-[20px] flex items-center gap-1.5 shadow-sm z-30"
                    >
                      <Sparkles className="w-3 h-3" />
                      <span>Your Priority</span>
                    </motion.div>
                  )}

                  <div className="flex-grow">
                    <div className="flex items-center gap-3 mb-5">
                      <motion.div
                        initial={{ scale: 0, rotate: -90 }}
                        whileInView={{ scale: 1, rotate: 0 }}
                        viewport={{ once: true }}
                        transition={{ type: "spring", stiffness: 400, damping: 15, delay: 0.15 + index * 0.08 }}
                        className={`p-2.5 rounded-xl border ${isRelevant ? "bg-red-500/10 border-red-500/10 text-red-500" : "bg-background border-border-muted text-text-muted"}`}
                      >
                        <Icon className="w-6 h-6 stroke-[1.5]" />
                      </motion.div>
                      <motion.h3
                        initial={{ opacity: 0, x: -15 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ type: "spring", stiffness: 250, damping: 20, delay: 0.2 + index * 0.08 }}
                        className="font-extrabold text-lg leading-tight transition-colors duration-500"
                        style={{ color: 'var(--card-text-primary)' }}
                      >
                        {item.title}
                      </motion.h3>
                    </div>

                    <motion.p
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ type: "spring", stiffness: 200, damping: 20, delay: 0.25 + index * 0.08 }}
                      className="text-[13px] md:text-sm leading-relaxed mb-5 transition-colors duration-500"
                      style={{ color: 'var(--card-text-secondary)' }}
                    >
                      <strong className="font-bold block mb-1 transition-colors duration-500" style={{ color: 'var(--card-text-primary)' }}>The Context:</strong>
                      {item.context}
                    </motion.p>

                    <motion.p
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ type: "spring", stiffness: 200, damping: 20, delay: 0.3 + index * 0.08 }}
                      className="text-[13px] md:text-sm leading-relaxed mb-5 border-l-[1.5px] border-black/10 dark:border-white/20 pl-3 transition-colors duration-500"
                      style={{ color: 'var(--card-text-secondary)' }}
                    >
                      <strong className="font-bold block mb-1 transition-colors duration-500" style={{ color: 'var(--card-text-primary)' }}>The Impact:</strong>
                      {item.consequence}
                    </motion.p>
                  </div>

                  <motion.div
                    initial={{ opacity: 0, y: 15, scale: 0.95 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ type: "spring", stiffness: 200, damping: 20, delay: 0.35 + index * 0.08 }}
                    className={`mt-2 p-3.5 rounded-xl text-[13px] font-medium leading-relaxed mr-12 sm:mr-16 ${isRelevant ? "bg-red-500/10 text-red-600 dark:text-red-400 border border-red-500/10" : "bg-background border-border-muted text-text-muted"}`}
                  >
                    <strong className="text-red-600 dark:text-red-400 font-black block uppercase tracking-wider text-[10px] mb-1">Business Penalty:</strong>
                    {item.penalty}
                  </motion.div>
                </CustomShapeCard>
              </motion.div>
            );
          })}
        </div>

        {/* Narrative Box */}
        <motion.div
          initial={{ opacity: 0, x: -40, filter: "blur(6px)" }}
          whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ type: "spring", stiffness: 180, damping: 22, delay: 0.1 }}
          className="mt-12 p-6 md:p-8 rounded-2xl border border-border-muted bg-card shadow-sm flex flex-col md:flex-row items-center gap-6"
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 300, damping: 18, delay: 0.25 }}
            className="p-4 rounded-xl bg-foreground text-background shrink-0 text-center md:text-left min-w-[150px]"
          >
            <span className="text-[10px] font-extrabold tracking-widest opacity-80 uppercase block">Case Study Snippet</span>
            <div className="text-3xl font-black mt-1 text-primary">14 Days</div>
            <div className="text-xs opacity-85 mt-0.5">To Audit Compliance manually</div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 200, damping: 20, delay: 0.35 }}
            className="flex-1"
          >
            <h4 className="text-base font-bold text-foreground mb-1">
              &quot;We realized our compliance risk was a ticking time bomb.&quot;
            </h4>
            <p className="text-sm text-text-muted leading-relaxed">
              When standard audits hit a 300-employee manufacturing unit in Chennai, inconsistencies in overtime payouts and statutory PF declarations resulted in massive retrospective penalties. Fragmented systems made checking audits difficult. A4Tool was built to solve this exact vulnerability.
            </p>
          </motion.div>
        </motion.div>

      </div>
    </section>
  );
}
