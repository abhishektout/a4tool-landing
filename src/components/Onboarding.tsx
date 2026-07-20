"use client";

import { useState, useEffect } from "react";
import Cookies from "js-cookie";
import { motion, AnimatePresence } from "framer-motion";
import {
  CreditCard,
  Clock,
  UserPlus,
  TrendingUp,
  Laptop,
  Smile,
  Layers,
  Check,
  ArrowRight
} from "lucide-react";

export type ModuleKey = "payroll" | "attendance" | "recruitment" | "performance" | "assets" | "experience" | "complete";

export interface OnboardingProps {
  onComplete: (selections: ModuleKey[]) => void;
}

const CARDS: { key: ModuleKey; label: string; desc: string; icon: any }[] = [
  {
    key: "payroll",
    label: "Payroll & Compliance",
    desc: "Automated TDS, PF/ESI, Indian Labour Code compliance, and 1-click payouts.",
    icon: CreditCard,
  },
  {
    key: "attendance",
    label: "Attendance & Workforce Tracking",
    desc: "Geofenced attendance, shift roster planner, and real-time tracking.",
    icon: Clock,
  },
  {
    key: "recruitment",
    label: "Recruitment & Onboarding",
    desc: "Applicant tracking, offer letter releases, and zero-paper onboarding.",
    icon: UserPlus,
  },
  {
    key: "performance",
    label: "Performance Management",
    desc: "360 reviews, OKRs, skill matrices, and structured growth plans.",
    icon: TrendingUp,
  },
  {
    key: "assets",
    label: "Asset Management",
    desc: "Track company hardware, software licenses, lifecycle and assignments.",
    icon: Laptop,
  },
  {
    key: "experience",
    label: "Employee Experience",
    desc: "Helpdesk ticket desk, corporate announcements, surveys, and directory.",
    icon: Smile,
  },
  {
    key: "complete",
    label: "Complete HRMS Suite",
    desc: "All of the above. A single truth source for all workforce operations.",
    icon: Layers,
  },
];

export default function Onboarding({ onComplete }: OnboardingProps) {
  const [selected, setSelected] = useState<ModuleKey[]>([]);

  const handleToggle = (key: ModuleKey) => {
    if (key === "complete") {
      if (selected.includes("complete")) {
        setSelected([]);
      } else {
        setSelected(["complete", "payroll", "attendance", "recruitment", "performance", "assets", "experience"]);
      }
      return;
    }

    let next = [...selected];
    if (next.includes("complete")) {
      next = next.filter(k => k !== "complete");
    }

    if (next.includes(key)) {
      next = next.filter(k => k !== key);
    } else {
      next.push(key);
    }

    // If all other sub-modules are selected, automatically check "complete"
    const subModules = CARDS.filter(c => c.key !== "complete").map(c => c.key);
    const allSelected = subModules.every(sub => next.includes(sub));
    if (allSelected) {
      next.push("complete");
    }

    setSelected(next);
  };

  const handleFinish = () => {
    // If nothing selected, default to complete
    const finalSelections: ModuleKey[] = selected.length === 0 ? ["complete"] : selected;
    Cookies.set("a4tool_onboarded", "true", { expires: 365, path: '/' });
    Cookies.set("a4tool_selections", JSON.stringify(finalSelections), { expires: 365, path: '/' });
    onComplete(finalSelections);
  };

  // Skip animations on load and check if already selected
  useEffect(() => {
    const isCompleted = Cookies.get("a4tool_onboarded");
    const saved = Cookies.get("a4tool_selections");
    if (isCompleted && saved) {
      try {
        onComplete(JSON.parse(saved) as ModuleKey[]);
      } catch (e) {
        // Fallback if parsing fails
      }
    }
  }, [onComplete]);

  return (
    <div className="fixed inset-0 z-[100] bg-white text-slate-900 overflow-y-auto px-4 flex flex-col">
      <div className="relative max-w-5xl w-full mx-auto z-10 my-auto py-8 md:py-12">
        <div className="text-center mb-6 md:mb-8">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-blue-100 bg-blue-50 text-xs font-semibold text-blue-700 mb-4"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-blue-600 animate-pulse"></span>
            India's Leading Workforce Platform
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl md:text-5xl font-bold tracking-tight text-slate-900 mb-4"
          >
            What would you like to improve?
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-base md:text-lg text-slate-500 max-w-xl mx-auto"
          >
            Select all that apply. We'll personalize your workspace experience.
          </motion.p>
        </div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6 md:mb-8"
          initial="hidden"
          animate="show"
          variants={{
            hidden: { opacity: 0 },
            show: {
              opacity: 1,
              transition: {
                staggerChildren: 0.05
              }
            }
          }}
        >
          {CARDS.map((card) => {
            const isSelected = selected.includes(card.key);
            const Icon = card.icon;

            return (
              <motion.div
                key={card.key}
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  show: { opacity: 1, y: 0 }
                }}
                whileHover={{ scale: 1.015 }}
                onClick={() => handleToggle(card.key)}
                className={`relative cursor-pointer text-left p-5 rounded-xl border transition-all duration-200 ${isSelected
                  ? "border-blue-600 bg-blue-50/50 shadow-sm ring-1 ring-blue-600/20"
                  : "border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50"
                  } ${card.key === "complete" ? "md:col-span-2 lg:col-span-3 border-dashed" : ""}`}
              >
                <div className="flex items-start gap-4">
                  <div className={`p-2.5 rounded-lg border ${isSelected
                    ? "bg-blue-600 border-blue-600 text-white shadow-sm shadow-blue-600/20"
                    : "bg-slate-50 border-slate-200 text-slate-500"
                    }`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-slate-900 text-base flex items-center justify-between">
                      {card.label}
                      <span className={`w-5 h-5 rounded-full border flex items-center justify-center transition-all ${isSelected
                        ? "bg-blue-600 border-blue-600 text-white"
                        : "border-slate-300 bg-white"
                        }`}>
                        {isSelected && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                      </span>
                    </h3>
                    <p className="mt-1.5 text-xs md:text-sm text-slate-500 leading-relaxed">
                      {card.desc}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="text-center"
        >
          <button
            onClick={handleFinish}
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm shadow-md shadow-blue-600/20 transition-all duration-200 active:scale-95"
          >
            {selected.length === 0 ? "Explore A4Tool HRMS" : "Configure My Workspace"}
            <ArrowRight className="w-4 h-4" />
          </button>

          <p className="mt-4 text-[10px] md:text-xs text-slate-400 mb-auto">
            By continuing, you agree to optimize your workspace layout. You can change these preferences at any time.
          </p>
        </motion.div>
      </div>
    </div>
  );
}
