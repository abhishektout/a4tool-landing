"use client";

import { useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { Mail, User, Phone, ArrowRight, Sparkles } from "lucide-react";
import AuthLayout from "@/components/auth/AuthLayout";
import FieldError from "@/components/auth/FieldError";
import { useFormValidation } from "@/hooks/useFormValidation";
import { signupSchema } from "@/lib/validation";

const PLAN_PRICES: Record<string, { name: string; monthly: number }> = {
  starter: { name: "Starter", monthly: 49 },
  growth: { name: "Growth", monthly: 95 },
  scale: { name: "Scale", monthly: 159 },
};

export default function SignupPage() {
  const [isLoading, setIsLoading] = useState(false);
  const searchParams = useSearchParams();

  // Read pricing context from URL query params
  const planId = searchParams.get("plan");
  const employeeCount = searchParams.get("employees");
  const billing = searchParams.get("billing") || "annual";
  const planInfo = planId ? PLAN_PRICES[planId] : null;

  const rate = planInfo
    ? (billing === "annual" ? Math.floor(planInfo.monthly * 0.8) : planInfo.monthly)
    : 0;
  const total = planInfo && employeeCount ? rate * parseInt(employeeCount) : 0;

  const form = useFormValidation({
    initialValues: { firstName: "", lastName: "", email: "", phone: "" },
    schema: signupSchema,
    onSubmit: () => {
      setIsLoading(true);
      setTimeout(() => setIsLoading(false), 1500);
    },
  });

  return (
    <AuthLayout variant="signup">
      {/* Plan Summary Banner */}
      {planInfo && employeeCount && (
        <div className="mb-4 p-3.5 rounded-xl bg-primary/5 border border-primary/20 flex items-start gap-3">
          <Sparkles className="w-5 h-5 text-primary shrink-0 mt-0.5" />
          <div className="flex-1 min-w-0">
            <p className="text-[13px] font-bold text-gray-900 dark:text-white leading-tight">
              {planInfo.name} Plan · {employeeCount} employees
            </p>
            <p className="text-[11px] text-gray-600 dark:text-slate-400 mt-0.5">
              Estimated <strong className="text-gray-900 dark:text-white">₹{total.toLocaleString()}/mo</strong>
              {billing === "annual" && " (billed annually)"}
              {" · "}
              <Link href="/pricing" className="text-primary hover:underline font-semibold">Change plan</Link>
            </p>
          </div>
        </div>
      )}

      {/* Header */}
      <div className="mb-5">
        <h2 className="text-2xl font-black text-gray-900 dark:text-white tracking-tight leading-tight">
          Sign up
        </h2>
        <p className="text-[13px] text-gray-600 dark:text-slate-400 mt-1 font-medium">
          Experience the future of HR management.
        </p>
      </div>

      {/* Form */}
      <form onSubmit={form.handleSubmit} className="space-y-3.5" noValidate>
        {/* First & Last Name */}
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-[11px] font-bold text-gray-600 dark:text-slate-400 uppercase tracking-widest mb-1.5 ml-1">
              First Name <span className="text-red-500">*</span>
            </label>
            <div className="relative group">
              <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-600 dark:text-slate-400 group-focus-within:text-primary transition-colors duration-300 pointer-events-none" />
              <input
                type="text"
                value={form.values.firstName}
                onChange={form.handleChange("firstName")}
                onBlur={form.handleBlur("firstName")}
                placeholder="John"
                className={`w-full pl-10 pr-3 py-2.5 rounded-xl border bg-white/50 dark:bg-slate-800/50 hover:bg-white dark:bg-slate-800 text-gray-900 dark:text-white text-[13px] font-medium placeholder:text-gray-600 dark:text-slate-400/40 focus:outline-none focus:ring-4 transition-all shadow-sm ${form.hasError("firstName")
                    ? "border-red-400/80 focus:border-red-400 focus:ring-red-500/10"
                    : "border-gray-100 dark:border-slate-700/60 focus:border-primary/60 focus:ring-primary/10"
                  }`}
              />
            </div>
            <FieldError message={form.getFieldError("firstName")} />
          </div>
          <div>
            <label className="block text-[11px] font-bold text-gray-600 dark:text-slate-400 uppercase tracking-widest mb-1.5 ml-1">
              Last Name <span className="text-red-500">*</span>
            </label>
            <div className="relative group">
              <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-600 dark:text-slate-400 group-focus-within:text-primary transition-colors duration-300 pointer-events-none" />
              <input
                type="text"
                value={form.values.lastName}
                onChange={form.handleChange("lastName")}
                onBlur={form.handleBlur("lastName")}
                placeholder="Doe"
                className={`w-full pl-10 pr-3 py-2.5 rounded-xl border bg-white/50 dark:bg-slate-800/50 hover:bg-white dark:bg-slate-800 text-gray-900 dark:text-white text-[13px] font-medium placeholder:text-gray-600 dark:text-slate-400/40 focus:outline-none focus:ring-4 transition-all shadow-sm ${form.hasError("lastName")
                    ? "border-red-400/80 focus:border-red-400 focus:ring-red-500/10"
                    : "border-gray-100 dark:border-slate-700/60 focus:border-primary/60 focus:ring-primary/10"
                  }`}
              />
            </div>
            <FieldError message={form.getFieldError("lastName")} />
          </div>
        </div>

        {/* Work Email */}
        <div>
          <label className="block text-[11px] font-bold text-gray-600 dark:text-slate-400 uppercase tracking-widest mb-1.5 ml-1">
            Work Email Address <span className="text-red-500">*</span>
          </label>
          <div className="relative group">
            <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-600 dark:text-slate-400 group-focus-within:text-primary transition-colors duration-300 pointer-events-none" />
            <input
              type="email"
              value={form.values.email}
              onChange={form.handleChange("email")}
              onBlur={form.handleBlur("email")}
              placeholder="john@company.com"
              className={`w-full pl-10 pr-3 py-2.5 rounded-xl border bg-white/50 dark:bg-slate-800/50 hover:bg-white dark:bg-slate-800 text-gray-900 dark:text-white text-[13px] font-medium placeholder:text-gray-600 dark:text-slate-400/40 focus:outline-none focus:ring-4 transition-all shadow-sm ${form.hasError("email")
                  ? "border-red-400/80 focus:border-red-400 focus:ring-red-500/10"
                  : "border-gray-100 dark:border-slate-700/60 focus:border-primary/60 focus:ring-primary/10"
                }`}
            />
          </div>
          <FieldError message={form.getFieldError("email")} />
        </div>

        {/* Contact Number */}
        <div>
          <label className="block text-[11px] font-bold text-gray-600 dark:text-slate-400 uppercase tracking-widest mb-1.5 ml-1">
            Contact Number <span className="text-red-500">*</span>
          </label>
          <div className="relative group">
            <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-600 dark:text-slate-400 group-focus-within:text-primary transition-colors duration-300 pointer-events-none" />
            <input
              type="tel"
              value={form.values.phone}
              onChange={form.handleChange("phone")}
              onBlur={form.handleBlur("phone")}
              placeholder="+1 (555) 000-0000"
              className={`w-full pl-10 pr-3 py-2.5 rounded-xl border bg-white/50 dark:bg-slate-800/50 hover:bg-white dark:bg-slate-800 text-gray-900 dark:text-white text-[13px] font-medium placeholder:text-gray-600 dark:text-slate-400/40 focus:outline-none focus:ring-4 transition-all shadow-sm ${form.hasError("phone")
                  ? "border-red-400/80 focus:border-red-400 focus:ring-red-500/10"
                  : "border-gray-100 dark:border-slate-700/60 focus:border-primary/60 focus:ring-primary/10"
                }`}
            />
          </div>
          <FieldError message={form.getFieldError("phone")} />
        </div>

        {/* Submit */}
        <button
          type="submit"
          disabled={isLoading}
          className="w-full flex items-center justify-center gap-2 py-2.5 mt-1 rounded-xl bg-gradient-to-r from-primary to-primary-hover disabled:opacity-70 text-white font-bold text-[13px] transition-all shadow-md shadow-primary/25 cursor-pointer hover:shadow-lg hover:shadow-primary/30 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] group"
        >
          {isLoading ? (
            <div className="flex items-center gap-2">
              <div className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              <span>Processing...</span>
            </div>
          ) : (
            <>
              <span className="tracking-wide">Continue to Organization Info</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </>
          )}
        </button>
      </form>

      {/* Divider */}
      <div className="flex items-center gap-4 my-5">
        <div className="flex-1 h-px bg-border-muted/60" />
        <span className="text-[9px] font-bold text-gray-600 dark:text-slate-400 uppercase tracking-[0.2em]">
          or continue with
        </span>
        <div className="flex-1 h-px bg-border-muted/60" />
      </div>

      {/* Social Login */}
      <div className="grid grid-cols-2 gap-3">
        <button className="flex items-center justify-center gap-2 py-2 rounded-xl border border-gray-100 dark:border-slate-700/60 bg-white/50 dark:bg-slate-800/50 hover:bg-white dark:bg-slate-800 hover:border-gray-100 dark:border-slate-700 text-gray-900 dark:text-white text-[13px] font-bold transition-all cursor-pointer hover:-translate-y-0.5 hover:shadow-sm active:translate-y-0 active:scale-[0.98]">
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
        <button className="flex items-center justify-center gap-2 py-2 rounded-xl border border-gray-100 dark:border-slate-700/60 bg-white/50 dark:bg-slate-800/50 hover:bg-white dark:bg-slate-800 hover:border-gray-100 dark:border-slate-700 text-gray-900 dark:text-white text-[13px] font-bold transition-all cursor-pointer hover:-translate-y-0.5 hover:shadow-sm active:translate-y-0 active:scale-[0.98]">
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
          </svg>
          <span>GitHub</span>
        </button>
      </div>

      {/* Bottom Link */}
      <div className="mt-5 text-center text-[13px] text-gray-600 dark:text-slate-400 font-medium">
        Already have an account?{" "}
        <Link
          href="/login"
          className="font-bold text-primary hover:text-primary-hover transition-colors"
        >
          Sign in here
        </Link>
      </div>
    </AuthLayout>
  );
}
