{/*import React from 'react';
import ScrollStack, { ScrollStackItem } from './ScrollStack';
import { BadgeCheck } from 'lucide-react';

const featureData = [
  {
    title: "Payroll & TDS Management",
    description: "Simplify payroll processing and ensure tax compliance effortlessly.",
    features: [
      { name: "Auto Salary Structuring", desc: "Comply with new labour codes instantly" },
      { name: "TDS Calculator (Old & New Regime)", desc: "Zero employee complaints on tax deductions" },
      { name: "Payslip Generation", desc: "Professional payslips in one click" },
      { name: "Statutory Compliance (PF/ESI)", desc: "Auto-calculated and filed on time" },
    ],
    color: "bg-slate-900 border-slate-700/50",
    gradient: "from-blue-500/10 to-blue-600/5",
    iconColor: "text-blue-400"
  },
  {
    title: "Compliance & Audit Readiness",
    description: "Stay compliant and audit-ready with automated alerts and secure document storage.",
    features: [
      { name: "Compliance Calendar", desc: "Never miss a filing deadline" },
      { name: "Document Vault", desc: "All records audit-ready, always" },
      { name: "Multi-State Compliance", desc: "One dashboard for all state rules" },
      { name: "Auto Reminders & Alerts", desc: "Stay ahead of penalties" },
    ],
    color: "bg-slate-900 border-slate-700/50",
    gradient: "from-purple-500/10 to-purple-600/5",
    iconColor: "text-purple-400"
  },
  {
    title: "Employee & Asset Management",
    description: "Manage your workforce and company assets from a single, centralized hub.",
    features: [
      { name: "Employee Directory", desc: "Complete profiles with documents" },
      { name: "Asset Tracking", desc: "Assign, track, and recover devices" },
      { name: "Employee Self-Service", desc: "Reduce HR queries by 70%" },
      { name: "Role & Permission Management", desc: "Secure data access" },
    ],
    color: "bg-slate-900 border-slate-700/50",
    gradient: "from-emerald-500/10 to-emerald-600/5",
    iconColor: "text-emerald-400"
  },
  {
    title: "Hiring to Exit",
    description: "Streamline the entire employee lifecycle from onboarding to seamless offboarding.",
    features: [
      { name: "Offer Letter Automation", desc: "Send branded offers in minutes" },
      { name: "Digital Onboarding", desc: "Paperless Day 1 experience" },
      { name: "Full & Final Settlement", desc: "Error-free exit calculations" },
      { name: "Exit Interviews", desc: "Structured feedback collection" },
    ],
    color: "bg-slate-900 border-slate-700/50",
    gradient: "from-amber-500/10 to-amber-600/5",
    iconColor: "text-amber-400"
  },
  {
    title: "Attendance & Reimbursement",
    description: "Automate attendance tracking and simplify expense approvals.",
    features: [
      { name: "Attendance Tracking", desc: "Biometric, geo, or app-based" },
      { name: "Leave Management", desc: "Custom policies, auto-balance" },
      { name: "Expense Reimbursement", desc: "Submit, approve, track — all digital" },
      { name: "Shift Management", desc: "Flexible rosters for any team" },
    ],
    color: "bg-slate-900 border-slate-700/50",
    gradient: "from-rose-500/10 to-rose-600/5",
    iconColor: "text-rose-400"
  },
  {
    title: "Reports & Insights",
    description: "Make data-driven decisions with comprehensive analytics and custom dashboards.",
    features: [
      { name: "Payroll Reports", desc: "Detailed breakdowns per department" },
      { name: "Headcount Analytics", desc: "Track growth and attrition" },
      { name: "Compliance Reports", desc: "One-click statutory reports" },
      { name: "Custom Dashboards", desc: "See what matters to you" },
    ],
    color: "bg-slate-900 border-slate-700/50",
    gradient: "from-indigo-500/10 to-indigo-600/5",
    iconColor: "text-indigo-400"
  }
];

export default function Features() {
  return (
    <section className="py-24 relative overflow-hidden bg-[#E8F3FC] dark:bg-slate-900/50" id="features">



      <div className="w-full max-w-5xl mx-auto">
        <ScrollStack
          useWindowScroll={true}
          itemDistance={40}
          itemScale={0.03}
          itemStackDistance={30}
          baseScale={0.85}
          blurAmount={2}
        >
          {featureData.map((category, index) => (
            <ScrollStackItem
              key={index}
              itemClassName={`border backdrop-blur-md rounded-[2.5rem] p-6 md:p-12 !min-h-[450px] !h-auto flex flex-col justify-center ${category.color} bg-gradient-to-br ${category.gradient}`}
            >
              <div className="flex flex-col md:flex-row gap-6 md:gap-12 items-center h-full">
                <div className="flex-1 text-center md:text-left">
                  <h3 className="text-2xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
                    {category.title}
                  </h3>
                  <p className="text-gray-600 dark:text-slate-400 text-base md:text-lg mb-6 md:mb-0 max-w-md hidden md:block">
                    {category.description}
                  </p>
                </div>

                <div className="flex-1 w-full">
                  <div className="grid grid-cols-1 gap-3 md:gap-4">
                    {category.features.map((feature, fIndex) => (
                      <div key={fIndex} className="flex items-start gap-3 bg-slate-950/40 p-4 rounded-2xl border border-white/5 shadow-sm hover:border-white/10 transition-colors">
                        <BadgeCheck className={`w-6 h-6 shrink-0 mt-0.5 ${category.iconColor}`} />
                        <div>
                          <h4 className="text-gray-900 dark:text-white font-semibold text-sm md:text-base leading-tight mb-1">{feature.name}</h4>
                          <p className="text-gray-600 dark:text-slate-400 text-xs md:text-sm leading-snug">{feature.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </ScrollStackItem>
          ))}
        </ScrollStack>
      </div>
    </section>
  );
}*/}

import React from 'react';
import ScrollStack, { ScrollStackItem } from './ScrollStack';
import Image from 'next/image';

const featureData = [
  {
    index: "01",
    title: "Payroll & TDS Management",
    description: "Simplify payroll processing and ensure tax compliance effortlessly.",
    image: "/payrollandtds.jpg",
    features: [
      { name: "Auto Salary Structuring", desc: "Comply with new labour codes instantly" },
      { name: "TDS Calculator (Old & New Regime)", desc: "Zero employee complaints on tax deductions" },
      { name: "Payslip Generation", desc: "Professional payslips in one click" },
      { name: "Statutory Compliance (PF/ESI)", desc: "Auto-calculated and filed on time" },
    ],
  },
  {
    index: "02",
    title: "Compliance & Audit Readiness",
    description: "Stay compliant and audit-ready with automated alerts and secure document storage.",
    image: "/flux-2-pro_compliance_and_readliness.jpeg",
    features: [
      { name: "Compliance Calendar", desc: "Never miss a filing deadline" },
      { name: "Document Vault", desc: "All records audit-ready, always" },
      { name: "Multi-State Compliance", desc: "One dashboard for all state rules" },
      { name: "Auto Reminders & Alerts", desc: "Stay ahead of penalties" },
    ],
  },
  {
    index: "03",
    title: "Employee & Asset Management",
    description: "Manage your workforce and company assets from a single, centralized hub.",
    image: "/flux-2-pro_employee_and_asset_management.jpeg",
    features: [
      { name: "Employee Directory", desc: "Complete profiles with documents" },
      { name: "Asset Tracking", desc: "Assign, track, and recover devices" },
      { name: "Employee Self-Service", desc: "Reduce HR queries by 70%" },
      { name: "Role & Permission Management", desc: "Secure data access" },
    ],
  },
  {
    index: "04",
    title: "Hiring to Exit",
    description: "Streamline the entire employee lifecycle from onboarding to seamless offboarding.",
    image: "/flux-2-pro_hiring_to_exit.jpeg",
    features: [
      { name: "Offer Letter Automation", desc: "Send branded offers in minutes" },
      { name: "Digital Onboarding", desc: "Paperless Day 1 experience" },
      { name: "Full & Final Settlement", desc: "Error-free exit calculations" },
      { name: "Exit Interviews", desc: "Structured feedback collection" },
    ],
  },
  {
    index: "05",
    title: "Attendance & Reimbursement",
    description: "Automate attendance tracking and simplify expense approvals.",
    image: "/flux-2-pro_attendence_and_reimbursement.jpeg",
    features: [
      { name: "Attendance Tracking", desc: "Biometric, geo, or app-based" },
      { name: "Leave Management", desc: "Custom policies, auto-balance" },
      { name: "Expense Reimbursement", desc: "Submit, approve, track — all digital" },
      { name: "Shift Management", desc: "Flexible rosters for any team" },
    ],
  },
  {
    index: "06",
    title: "Reports & Insights",
    description: "Make data-driven decisions with comprehensive analytics and custom dashboards.",
    image: "/flux-2-pro_report_and_insight.jpeg",
    features: [
      { name: "Payroll Reports", desc: "Detailed breakdowns per department" },
      { name: "Headcount Analytics", desc: "Track growth and attrition" },
      { name: "Compliance Reports", desc: "One-click statutory reports" },
      { name: "Custom Dashboards", desc: "See what matters to you" },
    ],
  },
];

export default function Features() {
  return (
    <section className="relative overflow-hidden bg-[#E8F3FC] dark:bg-slate-900/50 pt-16 md:pt-24" id="features">

      <div className="container mx-auto px-4 md:px-6 relative z-10 mb-2">
        <div className="max-w-3xl mx-auto text-center">
          <span className="inline-block text-xs font-bold text-[#0A66C2] dark:text-blue-400 uppercase tracking-widest bg-blue-50 dark:bg-blue-500/10 border border-blue-100 dark:border-blue-500/20 px-3 py-1 rounded-full mb-4">
            Features
          </span>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-gray-900 dark:text-white mb-4">
            Everything Your HR Team Needs
          </h2>
          <p className="text-lg md:text-xl text-gray-600 dark:text-slate-400">
            Grouped by what matters - not cluttered with jargon.
          </p>
        </div>
      </div>

      <div className="w-full max-w-6xl xl:max-w-7xl mx-auto px-4 md:px-0">
        <ScrollStack
          useWindowScroll={true}
          itemDistance={24}
          itemScale={0.02}
          itemStackDistance={16}
          stackPosition="4%"
          baseScale={0.94}
          blurAmount={2}
        >
          {featureData.map((category, index) => (
            <ScrollStackItem
              key={index}
              itemClassName="!p-0 !min-h-[360px] md:!min-h-[400px] !h-auto flex flex-col relative overflow-hidden"
            >
              {/* signature accent: single hairline "seal" mark, consistent across every module */}
              <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#0A66C2]/70 dark:via-blue-400/70 to-transparent z-10 pointer-events-none" />

              <div className="flex flex-col lg:flex-row h-full w-full flex-1 items-stretch">
                
                {/* Left side: Full Bleed Image */}
                <div className="relative w-full lg:w-[40%] min-h-[220px] sm:min-h-[260px] lg:min-h-0 shrink-0">
                  <Image
                    src={category.image}
                    alt={category.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover"
                    priority={index === 0}
                  />
                </div>

                {/* Right side: Content */}
                <div className="flex-1 w-full flex flex-col justify-center p-6 md:p-10 lg:p-12">
                  <div className="flex items-baseline gap-3 mb-2">
                    <span className="font-mono text-xs tracking-widest text-[#0A66C2] dark:text-blue-400">
                      {category.index}
                    </span>
                    <span className="h-px w-8 bg-gray-200 dark:bg-slate-700" />
                    <span className="font-mono text-[10px] uppercase tracking-widest text-gray-600 dark:text-slate-400">
                      Feature
                    </span>
                  </div>

                  <h3 className="font-serif text-xl md:text-2xl lg:text-3xl leading-tight font-semibold text-gray-900 dark:text-white mb-3">
                    {category.title}
                  </h3>

                  <p className="text-gray-600 dark:text-slate-400 text-sm leading-relaxed mb-4">
                    {category.description}
                  </p>

                  <div className="border-t border-gray-100 dark:border-slate-700 pt-3">
                    {category.features.map((feature, fIndex) => (
                      <div
                        key={fIndex}
                        className="flex items-start gap-3 py-2 border-b border-gray-100 dark:border-slate-700 last:border-0"
                      >
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0A66C2]/80 dark:bg-blue-400/80" />
                        <div className="min-w-0">
                          <h4 className="text-gray-900 dark:text-white font-medium text-sm leading-tight mb-0.5">
                            {feature.name}
                          </h4>
                          <p className="text-gray-600 dark:text-slate-400 text-xs leading-snug">
                            {feature.desc}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            </ScrollStackItem>
          ))}
        </ScrollStack>
      </div>
    </section>
  );
}