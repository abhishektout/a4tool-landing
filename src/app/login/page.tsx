"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, Lock, Eye, EyeOff, ArrowRight } from "lucide-react";
import AuthLayout from "@/components/auth/AuthLayout";
import FieldError from "@/components/auth/FieldError";
import { useFormValidation } from "@/hooks/useFormValidation";
import { loginSchema } from "@/lib/validation";

type Role = "employer" | "employee";

export default function LoginPage() {
  const [role, setRole] = useState<Role>("employee");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  const form = useFormValidation({
    initialValues: { email: "", password: "" },
    schema: loginSchema,
    onSubmit: (values) => {
      setIsLoading(true);

      if (rememberMe) {
        localStorage.setItem("a4tool_saved_email", values.email);
        localStorage.setItem("a4tool_saved_password", values.password);
      } else {
        localStorage.removeItem("a4tool_saved_email");
        localStorage.removeItem("a4tool_saved_password");
      }

      // Simulate API call
      setTimeout(() => setIsLoading(false), 1500);
    },
  });

  useEffect(() => {
    const savedEmail = localStorage.getItem("a4tool_saved_email");
    const savedPassword = localStorage.getItem("a4tool_saved_password");
    if (savedEmail && savedPassword) {
      form.setValue("email", savedEmail);
      form.setValue("password", savedPassword);
      setRememberMe(true);
    }
  }, []);

  const roleConfig = {
    employer: {
      subtitle: "Access your organization dashboard",
      cta: "Sign in to Dashboard",
    },
    employee: {
      subtitle: "Access your workspace and HR services",
      cta: "Sign in to Portal",
    },
  };

  return (
    <AuthLayout variant="login">
      {/* Role Toggle Tabs */}
      <div className="relative flex bg-gray-100/50 dark:bg-slate-800/50 backdrop-blur-md border border-gray-200/60 dark:border-slate-700/60 rounded-xl p-1 mb-5 shadow-sm">
        {/* Sliding indicator */}
        <motion.div
          className="absolute top-1 bottom-1 rounded-lg bg-white dark:bg-slate-700 border border-gray-200 dark:border-slate-600 shadow-md"
          layoutId="auth-tab-indicator"
          animate={{
            left: role === "employer" ? "4px" : "50%",
            width: "calc(50% - 4px)",
          }}
          transition={{ type: "spring", stiffness: 500, damping: 35 }}
        />
        <button
          onClick={() => setRole("employer")}
          className={`relative z-10 flex-1 py-1.5 text-[13px] font-bold rounded-lg transition-all duration-300 cursor-pointer ${role === "employer" ? "text-foreground" : "text-text-muted hover:text-foreground hover:bg-foreground/5"
            }`}
        >
          Login as Employer
        </button>
        <button
          onClick={() => setRole("employee")}
          className={`relative z-10 flex-1 py-1.5 text-[13px] font-bold rounded-lg transition-all duration-300 cursor-pointer ${role === "employee" ? "text-foreground" : "text-text-muted hover:text-foreground hover:bg-foreground/5"
            }`}
        >
          Login as Employee
        </button>
      </div>

      {/* Form Content */}
      <AnimatePresence mode="wait">
        <motion.div
          key={role}
          initial={{ opacity: 0, x: role === "employer" ? -15 : 15 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: role === "employer" ? 15 : -15 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
        >
          {/* Header */}
          <div className="mb-5">
            <h2 className="text-2xl font-black text-foreground tracking-tight leading-tight">
              Welcome Back
            </h2>
            <p className="text-[13px] text-text-muted mt-1 font-medium">{roleConfig[role].subtitle}</p>
          </div>

          {/* Form */}
          <form onSubmit={form.handleSubmit} className="space-y-3" noValidate>
            {/* Email */}
            <div>
              <label className="block text-[11px] font-bold text-text-muted uppercase tracking-widest mb-1.5 ml-1">
                Work Email <span className="text-red-500">*</span>
              </label>
              <div className="relative group">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted group-focus-within:text-primary transition-colors duration-300 pointer-events-none" />
                <input
                  type="email"
                  value={form.values.email}
                  onChange={form.handleChange("email")}
                  onBlur={form.handleBlur("email")}
                  placeholder="john@company.com"
                  className={`w-full pl-10 pr-3 py-2.5 rounded-xl border bg-background/50 hover:bg-background text-foreground text-[13px] font-medium placeholder:text-text-muted/40 focus:outline-none focus:ring-4 transition-all shadow-sm ${form.hasError("email")
                    ? "border-red-400/80 focus:border-red-400 focus:ring-red-500/10"
                    : "border-border-muted/60 focus:border-primary/60 focus:ring-primary/10"
                    }`}
                />
              </div>
              <FieldError message={form.getFieldError("email")} />
            </div>

            {/* Password */}
            <div>
              <div className="flex items-center justify-between mb-1.5 px-1">
                <label className="block text-[11px] font-bold text-text-muted uppercase tracking-widest">
                  Password
                </label>
                <a
                  href="#"
                  className="text-[11px] font-bold text-primary hover:text-primary-hover transition-colors"
                >
                  Forgot Password?
                </a>
              </div>
              <div className="relative group">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted group-focus-within:text-primary transition-colors duration-300 pointer-events-none" />
                <input
                  type={showPassword ? "text" : "password"}
                  value={form.values.password}
                  onChange={form.handleChange("password")}
                  onBlur={form.handleBlur("password")}
                  placeholder="••••••••"
                  className={`w-full pl-10 pr-10 py-2.5 rounded-xl border bg-background/50 hover:bg-background text-foreground text-[13px] font-medium placeholder:text-text-muted/40 focus:outline-none focus:ring-4 transition-all shadow-sm ${form.hasError("password")
                    ? "border-red-400/80 focus:border-red-400 focus:ring-red-500/10"
                    : "border-border-muted/60 focus:border-primary/60 focus:ring-primary/10"
                    }`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-2 top-1/2 -translate-y-1/2 text-text-muted hover:text-foreground transition-colors cursor-pointer p-1 rounded-md hover:bg-foreground/5"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                </button>
              </div>
              <FieldError message={form.getFieldError("password")} />
            </div>

            {/* Remember Me */}
            <div className="flex items-center gap-2 mt-1 mb-3 px-1">
              <input
                type="checkbox"
                id="rememberMe"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="w-3.5 h-3.5 rounded-[4px] border-border-muted/60 bg-background/50 text-primary focus:ring-primary/20 transition-colors cursor-pointer"
              />
              <label htmlFor="rememberMe" className="text-[11px] font-bold text-text-muted hover:text-foreground transition-colors cursor-pointer select-none uppercase tracking-widest">
                Remember me
              </label>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full flex items-center justify-center gap-2 py-2.5 mt-2 rounded-xl bg-gradient-to-r from-primary to-primary-hover disabled:opacity-70 text-white font-bold text-[13px] transition-all shadow-md shadow-primary/25 cursor-pointer hover:shadow-lg hover:shadow-primary/30 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] group"
            >
              {isLoading ? (
                <div className="flex items-center gap-2">
                  <div className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  <span>Signing in...</span>
                </div>
              ) : (
                <>
                  <span className="tracking-wide">{roleConfig[role].cta}</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </button>
          </form>

          {/* Divider */}
          <div className="flex items-center gap-4 my-5">
            <div className="flex-1 h-px bg-border-muted/60" />
            <span className="text-[9px] font-bold text-text-muted uppercase tracking-[0.2em]">
              or continue with
            </span>
            <div className="flex-1 h-px bg-border-muted/60" />
          </div>

          {/* Social Login */}
          <div className="grid grid-cols-2 gap-3">
            <button className="flex items-center justify-center gap-2 py-2 rounded-xl border border-border-muted/60 bg-background/50 hover:bg-bg-card hover:border-border-muted text-foreground text-[13px] font-bold transition-all cursor-pointer hover:-translate-y-0.5 hover:shadow-sm active:translate-y-0 active:scale-[0.98]">
              <svg className="w-4 h-4" viewBox="0 0 24 24">
                <path
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z"
                  fill="#4285F4"
                />
                <path
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  fill="#34A853"
                />
                <path
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                  fill="#FBBC05"
                />
                <path
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                  fill="#EA4335"
                />
              </svg>
              <span>Google</span>
            </button>
            <button className="flex items-center justify-center gap-2 py-2 rounded-xl border border-border-muted/60 bg-background/50 hover:bg-bg-card hover:border-border-muted text-foreground text-[13px] font-bold transition-all cursor-pointer hover:-translate-y-0.5 hover:shadow-sm active:translate-y-0 active:scale-[0.98]">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
              </svg>
              <span>GitHub</span>
            </button>
          </div>

          {/* Bottom Link */}
          <div className="mt-5 text-center text-[13px] text-text-muted font-medium">
            Don&apos;t have an account?{" "}
            <Link
              href="/#demo"
              className="font-bold text-primary hover:text-primary-hover transition-colors"
            >
              Book a Demo
            </Link>
          </div>
        </motion.div>
      </AnimatePresence>
    </AuthLayout>
  );
}
