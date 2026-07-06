"use client";

import React, { useState, useEffect } from "react";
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

export default function RoleBasedExperience() {
  const [activeRole, setActiveRole] = useState<RoleId>("organization");
  const [progressKey, setProgressKey] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveRole(current => {
        const currentIndex = ROLES.findIndex(r => r.id === current);
        const nextIndex = (currentIndex + 1) % ROLES.length;
        return ROLES[nextIndex].id;
      });
      setProgressKey(prev => prev + 1);
    }, 20000);
    return () => clearInterval(timer);
  }, [activeRole, progressKey]);

  const handleManualSelect = (id: RoleId) => {
    if (activeRole !== id) {
      setActiveRole(id);
      setProgressKey(prev => prev + 1);
    }
  };

  const activeData = ROLES.find(r => r.id === activeRole) || ROLES[0];

  return (
    <section className="py-[20px] bg-background relative overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-4 md:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-extrabold text-foreground mb-6 tracking-tight">
            One Platform. Personalized for{" "}
              Every Role.
          </h2>
          <p className="text-lg text-text-muted">
            Discover how every member of your organization gets a personalized HRMS experience—from leadership to employees—all within one intelligent platform.
          </p>
        </div>

        {/* Role Selector */}
        <div className="flex overflow-x-auto md:overflow-visible pb-6 md:pb-0 mb-16 -mx-4 px-4 md:mx-0 md:px-0 scrollbar-hide">
          <div className="flex justify-start md:justify-center gap-6 min-w-max md:min-w-0 mx-auto px-4 md:px-0">
            {ROLES.map((role) => {
              const isActive = activeRole === role.id;
              const Icon = role.icon;
              return (
                <button
                  key={role.id}
                  onClick={() => handleManualSelect(role.id)}
                  className={`relative overflow-hidden flex flex-col items-center justify-center gap-5 w-[140px] h-[160px] rounded-[16px] transition-all duration-300 border-2 ${
                    isActive 
                      ? "border-primary shadow-md scale-[1.02]" 
                      : "border-border-muted bg-bg-card hover:border-primary/50"
                  }`}
                >
                  {/* Animated Loader Background */}
                  {isActive && (
                    <motion.div
                      key={`progress-${role.id}-${progressKey}`}
                      initial={{ width: "0%" }}
                      animate={{ width: "100%" }}
                      transition={{ duration: 20, ease: "linear" }}
                      className="absolute left-0 top-0 bottom-0 bg-primary/10 z-0" 
                    />
                  )}
                  
                  <div className="relative z-10 flex flex-col items-center gap-4">
                    <div className={`transition-colors duration-300 ${
                      isActive 
                        ? "text-foreground" 
                        : "text-text-muted"
                    }`}>
                      <Icon className="w-12 h-12" strokeWidth={1.5} />
                    </div>
                    <span className={`font-bold text-sm tracking-wide transition-colors duration-300 ${
                      isActive ? "text-primary" : "text-text-muted"
                    }`}>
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
          <div className="lg:col-span-5 flex flex-col gap-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeRole + "-comparison"}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.4 }}
                className="flex flex-col gap-6"
              >
                {/* Without Card */}
                <div className="bg-red-50/80 dark:bg-red-950/20 backdrop-blur-md rounded-[20px] p-6 shadow-sm border border-red-200/60 dark:border-red-900/40">
                  <div className="flex items-center gap-3 mb-5">
                    <div className="w-10 h-10 rounded-full bg-red-100 dark:bg-red-900/50 flex items-center justify-center text-red-600 dark:text-red-400">
                      <XCircle className="w-5 h-5" />
                    </div>
                    <h3 className="text-xl font-bold text-red-900 dark:text-red-100">Without A4Tool</h3>
                  </div>
                  <ul className="space-y-4">
                    {activeData.without.map((item, idx) => (
                      <motion.li 
                        key={idx}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: idx * 0.1, duration: 0.3 }}
                        className="flex items-start gap-3 text-red-800/80 dark:text-red-200/80 font-medium"
                      >
                        <XCircle className="w-5 h-5 mt-0.5 shrink-0 text-red-500/70" />
                        <span>{item}</span>
                      </motion.li>
                    ))}
                  </ul>
                </div>

                {/* With Card */}
                <div className="bg-green-50/80 dark:bg-green-950/20 backdrop-blur-md rounded-[20px] p-6 shadow-xl border border-green-200 dark:border-green-900/40 relative overflow-hidden group hover:-translate-y-1 transition-transform duration-300">
                  <div className="absolute inset-0 bg-gradient-to-br from-green-500/5 to-emerald-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="relative z-10">
                    <div className="flex items-center gap-3 mb-5">
                      <div className="w-10 h-10 rounded-full bg-green-100 dark:bg-green-900/50 flex items-center justify-center text-green-600 dark:text-green-400">
                        <CheckCircle2 className="w-5 h-5" />
                      </div>
                      <h3 className="text-xl font-bold text-green-900 dark:text-green-100">With A4Tool</h3>
                    </div>
                    <ul className="space-y-4">
                      {activeData.with.map((item, idx) => (
                        <motion.li 
                          key={idx}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: idx * 0.1 + 0.2, duration: 0.3 }}
                          className="flex items-start gap-3 text-green-800 dark:text-green-200 font-semibold"
                        >
                          <CheckCircle2 className="w-5 h-5 mt-0.5 shrink-0 text-green-600 dark:text-green-400" />
                          <span>{item}</span>
                        </motion.li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right Card: Browser Dashboard Preview */}
          <div className="lg:col-span-7 h-full">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeRole + "-dashboard"}
                initial={{ opacity: 0, scale: 0.98, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.98, y: -10 }}
                transition={{ duration: 0.4 }}
                className="h-full bg-bg-card rounded-[20px] dashboard-shadow border border-border-muted overflow-hidden flex flex-col"
              >
                {/* Browser Top Bar */}
                <div className="px-4 py-3 border-b border-border-muted flex items-center gap-4 bg-background">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-400/90 shadow-sm" />
                    <div className="w-3 h-3 rounded-full bg-amber-400/90 shadow-sm" />
                    <div className="w-3 h-3 rounded-full bg-green-400/90 shadow-sm" />
                  </div>
                  <div className="flex-1 flex justify-center">
                    <div className="bg-border-muted/50 text-text-muted text-xs px-24 py-1.5 rounded-md font-mono flex items-center gap-2">
                      <Search className="w-3 h-3" />
                      app.a4tool.com/{activeRole}
                    </div>
                  </div>
                </div>

                {/* Dashboard App Shell */}
                <div className="flex-1 flex flex-col bg-background">
                  
                  {/* Top Navigation */}
                  <div className="px-6 py-4 flex items-center justify-between bg-bg-card border-b border-border-muted">
                    <div className="font-bold text-foreground">{activeData.dashboard.title}</div>
                    <div className="flex items-center gap-4 text-text-muted">
                      <Bell className="w-4 h-4 cursor-pointer hover:text-primary transition-colors" />
                      <Settings className="w-4 h-4 cursor-pointer hover:text-primary transition-colors" />
                      <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-primary to-primary-hover p-0.5">
                        <div className="w-full h-full bg-bg-card rounded-full flex items-center justify-center">
                          <User className="w-4 h-4 text-primary" />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Dashboard Content */}
                  <div className="p-6 flex-1 flex flex-col gap-6 overflow-hidden relative">
                    {/* Floating notification simulation */}
                    <motion.div 
                      initial={{ opacity: 0, y: -20, x: 20 }}
                      animate={{ opacity: 1, y: 0, x: 0 }}
                      transition={{ delay: 0.5, duration: 0.5, type: "spring" }}
                      className="absolute top-6 right-6 bg-bg-card shadow-xl border border-border-muted rounded-lg p-3 flex items-center gap-3 z-10"
                    >
                      <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                      <div className="text-xs font-medium text-text-muted">Data synced successfully</div>
                    </motion.div>

                    {/* Widget Grid */}
                    <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4 mt-8">
                      {activeData.dashboard.widgets.map((widget, idx) => {
                        const WIcon = getWidgetIcon(widget);
                        return (
                          <motion.div 
                            key={idx}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 + (idx * 0.05), duration: 0.4 }}
                            className="bg-bg-card p-4 rounded-xl shadow-sm border border-border-muted hover:shadow-md hover:border-primary/50 transition-all cursor-pointer group"
                          >
                            <div className="flex justify-between items-start mb-4">
                              <div className="p-2 rounded-lg bg-background group-hover:bg-primary/10 text-text-muted group-hover:text-primary transition-colors">
                                <WIcon className="w-5 h-5" />
                              </div>
                              <MoreHorizontal className="w-4 h-4 text-border-muted" />
                            </div>
                            <div>
                              <div className="text-xs text-text-muted font-medium mb-1 line-clamp-1">{widget}</div>
                              {/* Fake Data Sparkline / Value */}
                              <div className="h-2 w-1/2 bg-border-muted rounded-full mt-2 overflow-hidden">
                                <motion.div 
                                  initial={{ width: 0 }}
                                  animate={{ width: `${Math.floor(Math.random() * 60) + 40}%` }}
                                  transition={{ delay: 0.4 + (idx * 0.1), duration: 0.8 }}
                                  className="h-full bg-primary rounded-full"
                                />
                              </div>
                            </div>
                          </motion.div>
                        )
                      })}
                    </div>

                    {/* Abstract Data Area */}
                    <motion.div 
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.6 }}
                      className="flex-1 bg-bg-card rounded-xl shadow-sm border border-border-muted p-5 mt-2 flex flex-col"
                    >
                      <div className="h-4 w-32 bg-border-muted rounded-md mb-6" />
                      <div className="flex-1 flex items-end gap-2 px-2 pb-2">
                        {[40, 70, 45, 90, 65, 85, 60, 100, 50, 75].map((h, i) => (
                          <motion.div 
                            key={i}
                            initial={{ height: 0 }}
                            animate={{ height: `${h}%` }}
                            transition={{ delay: 0.4 + (i * 0.05), duration: 0.6, type: "spring" }}
                            className="flex-1 bg-gradient-to-t from-primary to-primary-hover rounded-t-sm opacity-20 hover:opacity-100 transition-opacity cursor-pointer"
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
