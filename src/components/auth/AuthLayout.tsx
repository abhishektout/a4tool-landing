"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Sun, Moon, TrendingUp, CheckCircle2, ArrowLeft } from "lucide-react";
import ShapeGrid from "../../Animations/ShapeGrid";

interface AuthLayoutProps {
  children: React.ReactNode;
  variant?: "login" | "signup";
}

export default function AuthLayout({ children, variant = "login" }: AuthLayoutProps) {
  const router = useRouter();
  const [theme, setTheme] = useState<"light" | "dark">("light");

  useEffect(() => {
    const isDark = document.documentElement.classList.contains("dark");
    setTheme(isDark ? "dark" : "light");
  }, []);

  const toggleTheme = () => {
    const nextTheme = theme === "light" ? "dark" : "light";
    if (nextTheme === "dark") {
      document.documentElement.classList.add("dark");
      localStorage.setItem("a4tool_theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("a4tool_theme", "light");
    }
    setTheme(nextTheme);
  };

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col items-center justify-center transition-colors duration-500 p-4 sm:p-6 gap-3 relative overflow-hidden">
      {/* Back Button — in-flow, above card */}
      <motion.div
        initial={{ opacity: 0, x: -16 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.4, delay: 0.1, ease: "easeOut" }}
        className="w-full max-w-[900px] lg:max-w-[1050px] xl:max-w-[1200px] 2xl:max-w-[1400px] relative z-20"
      >
        <button
          onClick={() => router.back()}
          className="group flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-border-muted/60 bg-bg-card/70 backdrop-blur-xl text-text-muted hover:text-foreground hover:border-primary/30 hover:bg-bg-card/90 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300 cursor-pointer active:scale-95"
          aria-label="Go back"
        >
          <ArrowLeft className="w-3.5 h-3.5 transition-transform duration-300 group-hover:-translate-x-0.5" />
          <span className="text-xs font-semibold tracking-wide">Back</span>
        </button>
      </motion.div>

      {/* Animated ShapeGrid Background */}
      <div className="absolute inset-0 z-0 pointer-events-auto">
        <ShapeGrid
          shape="hexagon"
          speed={0.5}
          hoverFillColor={theme === "dark" ? "rgba(29, 78, 216, 0.2)" : "rgba(29, 78, 216, 0.1)"}
          borderColor={theme === "dark" ? "rgba(255, 255, 255, 0.05)" : "rgba(0, 0, 0, 0.05)"}
          squareSize={50}
          hoverTrailAmount={4}
        />
      </div>

      {/* Ambient Background Glows */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-primary/20 blur-[120px] mix-blend-normal pointer-events-none opacity-60 dark:opacity-40" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-blue-600/10 blur-[120px] mix-blend-normal pointer-events-none opacity-60 dark:opacity-40" />

      {/* ───── ELEVATED CARD CONTAINER ───── */}
      <div className="w-full max-w-[900px] lg:max-w-[1050px] xl:max-w-[1200px] 2xl:max-w-[1400px] flex rounded-3xl border border-border-muted/60 bg-bg-card/80 backdrop-blur-2xl overflow-hidden shadow-[0_8px_40px_-12px_rgba(0,0,0,0.1)] dark:shadow-[0_8px_40px_-12px_rgba(0,0,0,0.6)] transition-all duration-500 relative z-10 hover:shadow-[0_16px_60px_-12px_rgba(0,0,0,0.15)] dark:hover:shadow-[0_16px_60px_-12px_rgba(0,0,0,0.7)]">
        {/* ───── LEFT BRANDING PANEL ───── */}
        <div className="hidden lg:flex lg:w-[50%] relative flex-col justify-between p-6 xl:p-8 overflow-hidden rounded-l-3xl bg-background/50">
          {/* Subtle gradient background */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_20%_60%,rgba(29,78,216,0.08),transparent_70%)] pointer-events-none" />
          <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-[radial-gradient(circle,rgba(29,78,216,0.06),transparent_60%)] pointer-events-none" />

          {/* Decorative top-right dot pattern */}
          <div className="absolute top-6 right-6 grid grid-cols-5 gap-1.5 opacity-[0.06] pointer-events-none">
            {Array.from({ length: 25 }).map((_, i) => (
              <motion.div
                key={i}
                className="w-1.5 h-1.5 rounded-full bg-foreground"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: i * 0.02 + 0.5 }}
              />
            ))}
          </div>

          {/* Top: Logo + Theme Toggle */}
          <div className="relative z-10 flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2 group">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-primary to-primary-hover flex items-center justify-center text-white font-bold text-sm shadow-md shadow-primary/25 group-hover:shadow-primary/40 group-hover:scale-105 transition-all duration-300">
                A
              </div>
              <span className="font-extrabold text-lg text-foreground tracking-tight">
                A4Tool{" "}
                <span className="text-primary font-bold text-[10px] border border-primary/20 bg-primary/10 rounded-md px-1.5 py-0.5 ml-0.5 align-middle">
                  HRMS
                </span>
              </span>
            </Link>
            <button
              onClick={toggleTheme}
              className="p-2 rounded-xl border border-border-muted/50 bg-background/50 hover:bg-bg-card text-text-muted hover:text-foreground transition-all duration-300 cursor-pointer hover:shadow-md hover:-translate-y-0.5 backdrop-blur-md"
              aria-label="Toggle Theme"
            >
              {theme === "light" ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
            </button>
          </div>

          {/* Middle: Headline + Cards */}
          <div className="relative z-10 flex-1 flex flex-col justify-center mt-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
            >
              <h1 className="text-3xl xl:text-4xl font-black tracking-tight leading-[1.1] text-foreground mb-3">
                {variant === "login" ? "Experience" : "Discover"} the{" "}
                <span className="text-primary relative inline-block">
                  Future
                  <svg className="absolute -bottom-1.5 left-0 w-full h-1.5 text-primary/30" viewBox="0 0 100 8" preserveAspectRatio="none">
                    <motion.path
                      d="M0 7 Q25 0, 50 4 Q75 8, 100 2"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 1, delay: 0.6, ease: "easeInOut" }}
                    />
                  </svg>
                </span>
                <br />
                of Workforce.
              </h1>
              <p className="text-xs text-text-muted leading-relaxed max-w-sm font-medium">
                {variant === "login"
                  ? "Join thousands of organizations transforming their workplace culture with A4Tool HRMS."
                  : "Experience a seamless way to manage your organization's human resources."}
              </p>
            </motion.div>

            {/* Floating UI Cards */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3, ease: "easeOut" }}
              className="relative mt-6 ml-2"
            >
              {/* Payroll Card */}
              <motion.div
                className="enterprise-card rounded-2xl p-3 w-[180px] mb-2 relative z-10 bg-bg-card/90 backdrop-blur-sm border-border-muted/50"
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                whileHover={{ y: -4, scale: 1.02, transition: { duration: 0.2 } }}
              >
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-6 h-6 rounded-lg bg-primary/10 flex items-center justify-center">
                    <svg className="w-3.5 h-3.5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                      <rect x="2" y="5" width="20" height="14" rx="2" />
                      <path d="M2 10h20" />
                    </svg>
                  </div>
                  <span className="text-[13px] font-bold text-foreground">Payroll</span>
                </div>
                {/* Progress bar */}
                <div className="h-1.5 rounded-full bg-border-muted overflow-hidden mb-1.5">
                  <motion.div
                    className="h-full rounded-full bg-gradient-to-r from-primary to-primary-hover shadow-[0_0_8px_rgba(29,78,216,0.5)]"
                    initial={{ width: 0 }}
                    animate={{ width: "72%" }}
                    transition={{ duration: 1.5, delay: 0.8, ease: "easeOut" }}
                  />
                </div>
                <span className="text-[10px] text-text-muted font-medium">Processing...</span>
              </motion.div>

              {/* Attendance Card — Overlapping */}
              <motion.div
                className="enterprise-card rounded-2xl p-3 w-[200px] ml-10 relative z-20 bg-bg-card/90 backdrop-blur-sm border-border-muted/50 shadow-xl"
                initial={{ x: 20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.6 }}
                whileHover={{ y: -4, scale: 1.02, transition: { duration: 0.2 } }}
              >
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-6 h-6 rounded-lg bg-emerald-500/10 flex items-center justify-center">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                  </div>
                  <span className="text-[13px] font-bold text-foreground">Attendance</span>
                </div>
                <div className="flex items-end gap-2">
                  <span className="text-2xl font-black text-foreground tracking-tight">98.4%</span>
                  <div className="flex items-center gap-0.5 text-emerald-500 text-[9px] font-bold mb-1 bg-emerald-500/10 px-1 py-0.5 rounded">
                    <TrendingUp className="w-2.5 h-2.5" />
                    <span>2.1% up</span>
                  </div>
                </div>
              </motion.div>

              {/* Decorative chat bubble */}
              <motion.div
                className="absolute top-4 right-6 w-8 h-8 rounded-xl bg-gradient-to-br from-primary to-primary-hover flex items-center justify-center shadow-lg shadow-primary/30"
                initial={{ scale: 0, rotate: -20 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ duration: 0.5, delay: 1.0, type: "spring", bounce: 0.5 }}
              >
                <svg className="w-3.5 h-3.5 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm0 14H6l-2 2V4h16v12z" />
                </svg>
              </motion.div>
            </motion.div>
          </div>

          {/* Bottom: Trust Badge */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.8 }}
            className="relative z-10 flex items-center gap-3 mt-4 pt-4 border-t border-border-muted/40"
          >
            {/* Avatar stack */}
            <div className="flex -space-x-2">
              {["#6366f1", "#f59e0b", "#10b981", "#ef4444", "#8b5cf6"].map((color, i) => (
                <div
                  key={i}
                  className="w-7 h-7 rounded-full border-[2px] border-background flex items-center justify-center text-white text-[9px] font-bold shadow-sm"
                  style={{ backgroundColor: color, zIndex: 5 - i }}
                >
                  {["A", "R", "S", "M", "K"][i]}
                </div>
              ))}
            </div>
            <div className="text-[11px] text-text-muted font-medium">
              Trusted by <strong className="text-foreground">2,000+</strong> forward-thinking teams
            </div>
          </motion.div>
        </div>

        {/* ───── VERTICAL SEPARATOR ───── */}
        <div className="hidden lg:block w-px bg-gradient-to-b from-transparent via-border-muted/50 to-transparent" />

        {/* ───── RIGHT FORM PANEL ───── */}
        <div className="w-full lg:w-[50%] flex flex-col items-center justify-center p-5 sm:p-6 lg:px-8 lg:py-6 relative bg-bg-card">
          {/* Subtle top-right gradient on form side */}
          <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-[radial-gradient(circle,rgba(29,78,216,0.03),transparent_60%)] pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-[250px] h-[250px] bg-[radial-gradient(circle,rgba(29,78,216,0.02),transparent_60%)] pointer-events-none" />

          {/* Mobile-only Header (in normal flow to prevent overlapping) */}
          <div className="lg:hidden w-full max-w-[360px] flex items-center justify-between mb-6 relative z-20">
            <Link href="/" className="flex items-center gap-2 group">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-primary-hover flex items-center justify-center text-white font-bold text-sm shadow-sm shadow-primary/20 group-hover:shadow-md transition-shadow">
                A
              </div>
              <span className="font-extrabold text-lg text-foreground tracking-tight">
                A4Tool
              </span>
            </Link>
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg border border-border-muted bg-background/50 hover:bg-bg-card text-text-muted hover:text-foreground transition-all shadow-sm cursor-pointer"
              aria-label="Toggle Theme"
            >
              {theme === "light" ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
            </button>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="w-full max-w-[360px] relative z-10"
          >
            {children}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
