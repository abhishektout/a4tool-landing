"use client";

import React, { useState, useRef, useCallback, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Building2, 
  Users, 
  Briefcase, 
  UserCircle, 
  User,
  AlertCircle,
  CheckCircle2,
  BarChart3,
  PieChart,
  Calendar,
  Clock,
  CreditCard,
  FileText,
  Activity,
  CheckSquare,
  XCircle,
  Search,
  Bell,
  Settings,
  MoreHorizontal
} from "lucide-react";

type RoleId = "organization" | "hr" | "manager" | "team_lead" | "employee";

interface RoleData {
  id: RoleId;
  name: string;
  icon: React.ElementType;
  without: string[];
  with: string[];
  dashboard: {
    title: string;
    widgets: string[];
  };
}

const ROLES: RoleData[] = [
  {
    id: "organization",
    name: "Organization",
    icon: Building2,
    without: [
      "Data scattered across departments",
      "No centralized workforce visibility",
      "Manual compliance tracking",
      "Slow decision making"
    ],
    with: [
      "Centralized HR operations",
      "Real-time workforce analytics",
      "Compliance automation",
      "Executive dashboards"
    ],
    dashboard: {
      title: "Executive Dashboard",
      widgets: [
        "Total Employees", "Department Overview", "Company Growth", 
        "Compliance Score", "Workforce Distribution", "Revenue Analytics", "Hiring Pipeline"
      ]
    }
  },
  {
    id: "hr",
    name: "HR",
    icon: Users,
    without: [
      "Manual onboarding processes",
      "Attendance tracking errors",
      "Payroll calculation delays",
      "Scattered employee records"
    ],
    with: [
      "Automated payroll & attendance",
      "Seamless employee lifecycle",
      "One-click recruitment",
      "Centralized employee directory"
    ],
    dashboard: {
      title: "HR Dashboard",
      widgets: [
        "Attendance", "Payroll", "Recruitment", "Employee Directory", 
        "Leave Requests", "Onboarding Status", "Performance Reviews"
      ]
    }
  },
  {
    id: "manager",
    name: "Manager",
    icon: Briefcase,
    without: [
      "No visibility of team productivity",
      "Leave approvals become bottlenecks",
      "Manual performance tracking",
      "Communication gaps"
    ],
    with: [
      "Real-time team dashboards",
      "One-click leave approvals",
      "Automated performance insights",
      "Centralized team calendar"
    ],
    dashboard: {
      title: "Manager Dashboard",
      widgets: [
        "Team Performance", "Pending Approvals", "Attendance Summary", 
        "Team Calendar", "Goals Progress", "Active Projects", "Employee Feedback"
      ]
    }
  },
  {
    id: "team_lead",
    name: "Team Lead",
    icon: UserCircle,
    without: [
      "Hard to assign daily work",
      "No real-time team analytics",
      "Siloed communication",
      "Manual sprint tracking"
    ],
    with: [
      "Automated task management",
      "Real-time team attendance",
      "Integrated goal tracking",
      "Transparent work allocation"
    ],
    dashboard: {
      title: "Lead Dashboard",
      widgets: [
        "Daily Tasks", "Sprint Progress", "Team Attendance", 
        "Work Allocation", "Weekly Goals", "Team Availability"
      ]
    }
  },
  {
    id: "employee",
    name: "Employee",
    icon: User,
    without: [
      "Cannot access payslips easily",
      "Leave requests take time",
      "No centralized portal",
      "Missed company updates"
    ],
    with: [
      "Self-service mobile portal",
      "Instant leave & attendance",
      "Digital payslips & docs",
      "Easy expense claims"
    ],
    dashboard: {
      title: "Employee Self-Service Dashboard",
      widgets: [
        "Attendance", "Leave Balance", "Payslips", "Documents", 
        "Expense Claims", "Performance Score", "Upcoming Holidays", "Profile"
      ]
    }
  }
];

// Helper to map widget names to icons
const getWidgetIcon = (name: string) => {
  const map: Record<string, any> = {
    "Total Employees": Users,
    "Department Overview": PieChart,
    "Company Growth": BarChart3,
    "Compliance Score": CheckSquare,
    "Workforce Distribution": Users,
    "Revenue Analytics": Activity,
    "Hiring Pipeline": UserCircle,
    
    "Attendance": Clock,
    "Payroll": CreditCard,
    "Recruitment": UserCircle,
    "Employee Directory": Users,
    "Leave Requests": Calendar,
    "Onboarding Status": CheckCircle2,
    "Performance Reviews": BarChart3,

    "Team Performance": Activity,
    "Pending Approvals": Clock,
    "Attendance Summary": Users,
    "Team Calendar": Calendar,
    "Goals Progress": CheckSquare,
    "Active Projects": Briefcase,
    "Employee Feedback": FileText,

    "Daily Tasks": CheckSquare,
    "Sprint Progress": Activity,
    "Team Attendance": Users,
    "Work Allocation": Briefcase,
    "Weekly Goals": CheckSquare,
    "Team Availability": Clock,

    "Leave Balance": Calendar,
    "Payslips": CreditCard,
    "Documents": FileText,
    "Expense Claims": CreditCard,
    "Performance Score": BarChart3,
    "Upcoming Holidays": Calendar,
    "Profile": User
  };
  return map[name] || FileText;
};

const TIMER_DURATION = 10000;

export default function RoleBasedExperience() {
  const [activeRole, setActiveRole] = useState<RoleId>("organization");
  const [timerKey, setTimerKey] = useState(0);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const dashboardRef = useRef<HTMLDivElement>(null);

  // Auto-advance timer
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveRole(current => {
        const idx = ROLES.findIndex(r => r.id === current);
        return ROLES[(idx + 1) % ROLES.length].id;
      });
      setTimerKey(k => k + 1);
    }, TIMER_DURATION);
    return () => clearInterval(timer);
  }, [timerKey]);

  const handleManualSelect = (id: RoleId) => {
    if (activeRole !== id) {
      setActiveRole(id);
      setTimerKey(k => k + 1); // reset timer
    }
  };

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    if (!dashboardRef.current) return;
    const rect = dashboardRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 8;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * -6;
    setTilt({ x, y });
  }, []);

  const handleMouseLeave = useCallback(() => {
    setTilt({ x: 0, y: 0 });
  }, []);

  const activeData = ROLES.find(r => r.id === activeRole) || ROLES[0];

  return (
    <section className="py-[20px] bg-transparent relative overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-4 md:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white mb-6 tracking-tight">
            One Platform. Personalized for{" "}
              Every Role.
          </h2>
          <p className="text-lg text-gray-600 dark:text-slate-400">
            Discover how every member of your organization gets a personalized HRMS experience—from leadership to employees—all within one intelligent platform.
          </p>
        </div>

        {/* Role Selector */}
        <div className="mb-8 md:mb-16 relative w-full px-2 md:px-0">
          <div className="flex flex-nowrap justify-between md:justify-center gap-1 md:gap-12 mx-auto w-full md:w-auto pb-2 md:pb-0">
            {ROLES.map((role) => {
              const isActive = activeRole === role.id;
              const Icon = role.icon;
              return (
                <button
                  key={role.id}
                  onClick={() => handleManualSelect(role.id)}
                  className={`relative flex flex-col items-center justify-center gap-1.5 md:gap-3 p-1 md:p-2 w-full md:w-auto h-auto shrink transition-all duration-200 outline-none cursor-pointer ${
                    isActive 
                      ? "text-primary" 
                      : "text-gray-600 dark:text-slate-400 hover:text-primary"
                  }`}
                >
                  <div className="relative z-10 flex flex-col items-center gap-1 md:gap-3">
                    <motion.div 
                      animate={{ scale: isActive ? 1.15 : 1 }}
                      transition={{ type: "spring", stiffness: 500, damping: 12 }}
                      className="relative mt-1"
                    >
                      {/* Circular progress ring */}
                      {isActive && (
                        <svg
                          key={`ring-${role.id}-${timerKey}`}
                          className="absolute -inset-1.5 w-[calc(100%+12px)] h-[calc(100%+12px)] md:-inset-2 md:w-[calc(100%+16px)] md:h-[calc(100%+16px)]"
                          viewBox="0 0 48 48"
                        >
                          {/* Background track */}
                          <circle cx="24" cy="24" r="21" fill="none" stroke="currentColor" strokeWidth="2" className="text-primary/15" />
                          {/* Animated progress */}
                          <circle
                            cx="24" cy="24" r="21"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.5"
                            strokeLinecap="round"
                            className="text-primary animate-ring-progress"
                            strokeDasharray="132"
                            strokeDashoffset="132"
                            transform="rotate(-90 24 24)"
                          />
                        </svg>
                      )}
                      <Icon className="w-5 h-5 md:w-9 md:h-9" strokeWidth={isActive ? 2.2 : 1.5} />
                    </motion.div>
                    <span className="font-semibold text-[8px] md:text-sm tracking-wider uppercase text-center px-0.5 leading-tight mt-1 md:mt-0">
                      {role.name}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Content Area */}
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Card: Comparison */}
          <div className="lg:col-span-5 flex flex-col gap-6" style={{ perspective: "800px" }}>
            <AnimatePresence mode="wait">
              <motion.div
                key={activeRole + "-comparison"}
                initial={{ opacity: 0, rotateY: -15, x: -40 }}
                animate={{ opacity: 1, rotateY: 0, x: 0 }}
                exit={{ opacity: 0, rotateY: 15, x: 40 }}
                transition={{ type: "spring", stiffness: 200, damping: 22 }}
                className="flex flex-col gap-6"
                style={{ transformStyle: "preserve-3d" }}
              >
                {/* Without Card */}
                <div className="bg-red-50/80 dark:bg-red-950/20 backdrop-blur-md rounded-[20px] p-5 md:p-6 shadow-sm border border-red-200/60 dark:border-red-900/40">
                  <div className="flex items-center gap-3 mb-4 md:mb-5">
                    <motion.div 
                      initial={{ scale: 0, rotate: -180 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{ type: "spring", stiffness: 300, damping: 15, delay: 0.1 }}
                      className="w-10 h-10 rounded-full bg-red-100 dark:bg-red-900/50 flex items-center justify-center text-red-600 dark:text-red-400"
                    >
                      <XCircle className="w-5 h-5" />
                    </motion.div>
                    <h3 className="text-xl font-bold text-red-900 dark:text-red-100">Without A4Tool</h3>
                  </div>
                  <ul className="space-y-3">
                    {activeData.without.map((item, idx) => (
                      <motion.li 
                        key={idx}
                        initial={{ opacity: 0, x: -30, filter: "blur(4px)" }}
                        animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                        transition={{ type: "spring", stiffness: 250, damping: 20, delay: 0.15 + idx * 0.08 }}
                        className="flex items-start gap-3 text-red-800/80 dark:text-red-200/80 font-medium"
                      >
                        <XCircle className="w-5 h-5 mt-0.5 shrink-0 text-red-500/70" />
                        <span>{item}</span>
                      </motion.li>
                    ))}
                  </ul>
                </div>

                {/* With Card */}
                <motion.div 
                  initial={{ opacity: 0, y: 30, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ type: "spring", stiffness: 200, damping: 20, delay: 0.2 }}
                  className="bg-green-50/80 dark:bg-green-950/20 backdrop-blur-md rounded-[20px] p-5 md:p-6 shadow-xl border border-green-200 dark:border-green-900/40 relative overflow-hidden group hover:-translate-y-1 transition-transform duration-300"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-green-500/5 to-emerald-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="relative z-10">
                    <div className="flex items-center gap-3 mb-5">
                      <motion.div
                        initial={{ scale: 0, rotate: 180 }}
                        animate={{ scale: 1, rotate: 0 }}
                        transition={{ type: "spring", stiffness: 300, damping: 15, delay: 0.3 }}
                        className="w-10 h-10 rounded-full bg-green-100 dark:bg-green-900/50 flex items-center justify-center text-green-600 dark:text-green-400"
                      >
                        <CheckCircle2 className="w-5 h-5" />
                      </motion.div>
                      <h3 className="text-xl font-bold text-green-900 dark:text-green-100">With A4Tool</h3>
                    </div>
                    <ul className="space-y-3">
                      {activeData.with.map((item, idx) => (
                        <motion.li 
                          key={idx}
                          initial={{ opacity: 0, x: -30, filter: "blur(4px)" }}
                          animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                          transition={{ type: "spring", stiffness: 250, damping: 20, delay: 0.35 + idx * 0.08 }}
                          className="flex items-start gap-3 text-green-800 dark:text-green-200 font-semibold"
                        >
                          <CheckCircle2 className="w-5 h-5 mt-0.5 shrink-0 text-green-600 dark:text-green-400" />
                          <span>{item}</span>
                        </motion.li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right Card: Browser Dashboard Preview */}
          <div className="lg:col-span-7 h-[500px] md:h-[600px] lg:h-auto lg:min-h-[650px] mt-8 lg:mt-0" style={{ perspective: "1200px" }}>
            <AnimatePresence mode="wait">
              <motion.div
                ref={dashboardRef}
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
                key={activeRole + "-dashboard"}
                initial={{ opacity: 0, rotateY: 10, scale: 0.92 }}
                animate={{ 
                  opacity: 1, rotateY: tilt.x, rotateX: tilt.y, scale: 1,
                  transition: { rotateY: { type: "spring", stiffness: 150, damping: 20 }, rotateX: { type: "spring", stiffness: 150, damping: 20 }, opacity: { duration: 0.3 }, scale: { type: "spring", stiffness: 200, damping: 20 } }
                }}
                exit={{ opacity: 0, rotateY: -10, scale: 0.92 }}
                transition={{ type: "spring", stiffness: 200, damping: 22 }}
                className="h-full bg-white dark:bg-slate-800 rounded-[20px] dashboard-shadow border border-gray-100 dark:border-slate-700 overflow-hidden flex flex-col"
                style={{ transformStyle: "preserve-3d" }}
              >
                {/* Browser Top Bar */}
                <div className="px-3 md:px-4 py-2.5 md:py-3 border-b border-gray-100 dark:border-slate-700 flex items-center gap-3 md:gap-4 bg-slate-50 dark:bg-slate-900/50">
                  <div className="flex items-center gap-1.5 md:gap-2 shrink-0">
                    <div className="w-2.5 h-2.5 md:w-3 md:h-3 rounded-full bg-red-400/90 shadow-sm" />
                    <div className="w-2.5 h-2.5 md:w-3 md:h-3 rounded-full bg-amber-400/90 shadow-sm" />
                    <div className="w-2.5 h-2.5 md:w-3 md:h-3 rounded-full bg-green-400/90 shadow-sm" />
                  </div>
                  <div className="flex-1 flex justify-center overflow-hidden px-2">
                    <div className="bg-gray-100 dark:bg-slate-700/50 text-gray-600 dark:text-slate-400 text-[10px] md:text-xs px-4 md:px-24 py-1.5 rounded-md font-mono flex items-center gap-2 w-full max-w-[180px] md:max-w-md justify-center truncate">
                      <Search className="w-3 h-3 shrink-0" />
                      <span className="truncate">app.a4tool.com/{activeRole}</span>
                    </div>
                  </div>
                </div>

                {/* Dashboard App Shell */}
                <div className="flex-1 flex flex-col bg-slate-50 dark:bg-slate-900/50">
                  
                  {/* Top Navigation */}
                  <div className="px-4 md:px-6 py-3 md:py-4 flex items-center justify-between bg-white dark:bg-slate-800 border-b border-gray-100 dark:border-slate-700">
                    <div className="font-bold text-sm md:text-base text-gray-900 dark:text-white truncate mr-2">{activeData.dashboard.title}</div>
                    <div className="flex items-center gap-3 md:gap-4 text-gray-600 dark:text-slate-400 shrink-0">
                      <Bell className="w-4 h-4 cursor-pointer hover:text-primary transition-colors" />
                      <Settings className="w-4 h-4 cursor-pointer hover:text-primary transition-colors" />
                      <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-primary to-primary-hover p-0.5">
                        <div className="w-full h-full bg-white dark:bg-slate-800 rounded-full flex items-center justify-center">
                          <User className="w-4 h-4 text-primary" />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Dashboard Content */}
                  <div className="p-6 flex-1 flex flex-col gap-6 overflow-hidden relative">
                    {/* Floating notification - slides from top-right corner with bounce */}
                    <motion.div 
                      initial={{ opacity: 0, x: 60, y: -20 }}
                      animate={{ opacity: 1, x: 0, y: 0 }}
                      transition={{ type: "spring", stiffness: 200, damping: 12, delay: 0.7 }}
                      className="hidden md:flex absolute top-6 right-6 bg-white dark:bg-slate-800 shadow-2xl shadow-primary/10 border border-gray-100 dark:border-slate-700 rounded-lg p-3 items-center gap-3 z-10 backdrop-blur-md"
                    >
                      <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse shrink-0" />
                      <div className="text-xs font-medium text-gray-600 dark:text-slate-400 whitespace-nowrap">Data synced successfully</div>
                    </motion.div>

                    {/* Widget Grid - varied entrance directions */}
                    <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-3 md:gap-4 mt-4 md:mt-8">
                      {activeData.dashboard.widgets.map((widget, idx) => {
                        const WIcon = getWidgetIcon(widget);
                        const col = idx % 4;
                        return (
                          <motion.div 
                            key={idx}
                            initial={{ opacity: 0, y: 20, scale: 0.95 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            transition={{ type: "spring", stiffness: 120, damping: 16, delay: 0.15 + (idx * 0.05) }}
                            className="bg-white dark:bg-slate-800 p-3 md:p-4 rounded-xl shadow-sm border border-gray-100 dark:border-slate-700 hover:shadow-md hover:border-primary/50 transition-all cursor-pointer group hover:-translate-y-1"
                          >
                            <div className="flex justify-between items-start mb-4">
                              <motion.div 
                                initial={{ opacity: 0, scale: 0.5 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ type: "spring", stiffness: 200, damping: 18, delay: 0.25 + (idx * 0.05) }}
                                className="p-2 rounded-lg bg-slate-50 dark:bg-slate-900/50 group-hover:bg-primary/10 text-gray-600 dark:text-slate-400 group-hover:text-primary transition-colors"
                              >
                                <WIcon className="w-5 h-5" />
                              </motion.div>
                              <MoreHorizontal className="w-4 h-4 text-gray-300 dark:text-slate-600" />
                            </div>
                            <div>
                              <div className="text-xs text-gray-600 dark:text-slate-400 font-medium mb-1 line-clamp-1">{widget}</div>
                              <div className="h-1.5 w-3/4 bg-gray-100 dark:bg-slate-700 rounded-full mt-2 overflow-hidden relative">
                                <motion.div 
                                  initial={{ width: 0, opacity: 0 }}
                                  animate={{ width: `${Math.floor(Math.random() * 60) + 40}%`, opacity: 1 }}
                                  transition={{ type: "tween", ease: "easeOut", duration: 0.8, delay: 0.4 + (idx * 0.05) }}
                                  className="absolute inset-y-0 left-0 bg-gradient-to-r from-primary to-primary-hover rounded-full"
                                />
                              </div>
                            </div>
                          </motion.div>
                        )
                      })}
                    </div>

                    {/* Abstract Data Area - wave cascade bars */}
                    <motion.div 
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ type: "spring", stiffness: 180, damping: 18, delay: 0.5 }}
                      className="flex-1 bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-gray-100 dark:border-slate-700 p-5 mt-2 flex flex-col group relative overflow-hidden"
                    >
                      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                      <div className="h-4 w-32 bg-gray-100 dark:bg-slate-700 rounded-md mb-6 relative z-10" />
                      <div className="flex-1 flex items-end gap-2 px-2 pb-2 relative z-10">
                        {[40, 70, 45, 90, 65, 85, 60, 100, 50, 75].map((h, i) => (
                          <motion.div 
                            key={i}
                            initial={{ height: "0%", scaleX: 0.5 }}
                            animate={{ height: `${h}%`, scaleX: 1 }}
                            transition={{ type: "spring", stiffness: 120, damping: 10, delay: 0.6 + (i * 0.06) }}
                            className="flex-1 bg-gradient-to-t from-primary to-primary-hover rounded-t-sm opacity-30 hover:opacity-100 transition-all cursor-pointer hover:shadow-[0_0_10px_rgba(37,99,235,0.5)]"
                          />
                        ))}
                      </div>
                    </motion.div>

                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

        </div>
      </div>
    </section>
  );
}
