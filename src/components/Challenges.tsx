"use client";

import { motion } from "framer-motion";
import { ModuleKey } from "./Onboarding";
import { 
  AlertTriangle, 
  Clock, 
  FileText, 
  HelpCircle, 
  FolderLock, 
  UserMinus,
  FileWarning,
  Sparkles
} from "lucide-react";

interface ChallengesProps {
  activeSelections: ModuleKey[];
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
    title: "Complex Salary Restructuring",
    context: "Balancing Basic, HRA, Special Allowance, LTA, and NPS under the Old vs New Tax regimes to minimize tax liabilities while staying minimum-wage compliant.",
    consequence: "Employees face surprise tax deductions in March, leading to payroll complaints and dissatisfaction.",
    penalty: "Frequent renegotiations, HR team spends 80+ hours handling Excel recalculation complaints.",
    icon: FileText
  },
  {
    id: "labour-code",
    category: "payroll",
    title: "Labour Code Compliance Failures",
    context: "Adhering to strict PF thresholds, state-specific Professional Tax (PT) slabs, and ESIC eligibility criteria across multiple office locations in India.",
    consequence: "Mismatch between employee payroll registers and monthly EPF/ESIC portal submissions.",
    penalty: "Up to 18% p.a. interest penalty on late deposits, and severe audit warnings.",
    icon: AlertTriangle
  },
  {
    id: "tds-confusion",
    category: "payroll",
    title: "TDS & Investment Proof Validation Chaos",
    context: "Validating manual Rent Receipts, HRA declarations, Section 80C/80D proofs, and Home Loan interest certificates from employees.",
    consequence: "HR teams manually inspecting PDFs in January and February, leading to high error rates and delayed TDS filing.",
    penalty: "Section 201 defaults, default fee of ₹200/day for late filing of Form 24Q quarterly returns.",
    icon: FileWarning
  },
  {
    id: "roster-leakage",
    category: "attendance",
    title: "Biometric vs Payroll Disconnect",
    context: "Compiling raw swipe-card logs from multiple office entries and mapping them against shift rotations and manual sick leaves.",
    consequence: "Unearned paid days, undetected buddy punching, and inaccurate Loss of Pay (LOP) calculations.",
    penalty: "Companies lose an average of 3.2% of their total wage bill to attendance leakage.",
    icon: Clock
  },
  {
    id: "remote-onboarding",
    category: "recruitment",
    title: "Fragmented Onboarding Experience",
    context: "Collecting PAN, Aadhaar, previous company UAN, and bank checks via email, WhatsApp, and physical paper copies.",
    consequence: "First-day delays, mismatched bank details, and delayed creation of corporate email accounts.",
    penalty: "15% of new hires drop out before Day-15 due to chaotic onboarding practices.",
    icon: HelpCircle
  },
  {
    id: "fnf-settlements",
    category: "recruitment",
    title: "Inaccurate Full & Final (FNF) Settlements",
    context: "Reconciling remaining leave balances, calculating gratuity eligibility, processing asset recovery, and calculating notice period buy-outs.",
    consequence: "Delayed payout releases, incorrect tax calculations, and friction with departing talent.",
    penalty: "Legal disputes, negative Glassdoor reviews, and delayed exit audits.",
    icon: UserMinus
  },
  {
    id: "asset-leakage",
    category: "assets",
    title: "Vanishing IT Assets & Hardware",
    context: "Tracking laptops, monitors, keys, and software access distributed to remote or hybrid employees.",
    consequence: "IT teams have zero visibility into who holds which serial number, leading to double assignments.",
    penalty: "Up to 8% of distributed company laptops are never recovered after employee resignations.",
    icon: FolderLock
  }
];

export default function Challenges({ activeSelections }: ChallengesProps) {
  // Sort challenges so that the selected categories come first
  const sortedChallenges = [...CHALLENGES].sort((a, b) => {
    const aSelected = activeSelections.includes(a.category);
    const bSelected = activeSelections.includes(b.category);
    if (aSelected && !bSelected) return -1;
    if (!aSelected && bSelected) return 1;
    return 0;
  });

  return (
    <section id="challenges" className="py-20 md:py-28 bg-background border-y border-border-muted transition-colors duration-250">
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
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sortedChallenges.map((item, index) => {
            const isRelevant = activeSelections.includes("complete") || activeSelections.includes(item.category);
            const Icon = item.icon;

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className={`enterprise-card p-6 rounded-xl relative overflow-hidden flex flex-col justify-between ${
                  isRelevant ? "border-primary bg-card ring-1 ring-primary/10 shadow-md shadow-primary/5" : "bg-card/60 opacity-80 border-border-muted"
                }`}
              >
                {isRelevant && (
                  <div className="absolute top-0 right-0 bg-primary text-white text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-bl flex items-center gap-1 shadow-xs">
                    <Sparkles className="w-2.5 h-2.5" />
                    <span>Your Priority</span>
                  </div>
                )}
                
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <div className={`p-2.5 rounded-lg border ${
                      isRelevant ? "bg-red-500/10 border-red-500/20 text-red-500" : "bg-background border-border-muted text-text-muted"
                    }`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="font-bold text-foreground text-base leading-tight">
                      {item.title}
                    </h3>
                  </div>

                  <p className="text-xs md:text-sm text-text-muted leading-relaxed mb-4">
                    <strong className="text-foreground font-bold block mb-0.5">The Context:</strong>
                    {item.context}
                  </p>

                  <p className="text-xs md:text-sm text-text-muted leading-relaxed mb-4 border-l-2 border-border-muted pl-3">
                    <strong className="text-foreground font-semibold block mb-0.5">The Impact:</strong>
                    {item.consequence}
                  </p>
                </div>

                <div className={`mt-2 p-3 rounded-lg border text-xs font-medium leading-relaxed ${
                  isRelevant ? "bg-red-500/5 border-red-500/15 text-red-700 dark:text-red-400" : "bg-background border-border-muted text-text-muted"
                }`}>
                  <strong className="text-red-850 dark:text-red-450 font-extrabold block uppercase tracking-wider text-[9px] mb-0.5">Business Penalty:</strong>
                  {item.penalty}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Narrative Box */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mt-12 p-6 md:p-8 rounded-2xl border border-border-muted bg-card shadow-sm flex flex-col md:flex-row items-center gap-6"
        >
          <div className="p-4 rounded-xl bg-foreground text-background shrink-0 text-center md:text-left min-w-[150px]">
            <span className="text-[10px] font-extrabold tracking-widest opacity-80 uppercase block">Case Study Snippet</span>
            <div className="text-3xl font-black mt-1 text-primary">14 Days</div>
            <div className="text-xs opacity-85 mt-0.5">To Audit Compliance manually</div>
          </div>
          <div className="flex-1">
            <h4 className="text-base font-bold text-foreground mb-1">
              "We realized our compliance risk was a ticking time bomb."
            </h4>
            <p className="text-sm text-text-muted leading-relaxed">
              When standard audits hit a 300-employee manufacturing unit in Chennai, inconsistencies in overtime payouts and statutory PF declarations resulted in massive retrospective penalties. Fragmented systems made checking audits difficult. A4Tool was built to solve this exact vulnerability.
            </p>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
