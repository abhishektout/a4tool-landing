"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Calendar,
  ShieldCheck,
  Users,
  PhoneCall,
  CheckCircle,
  Clock,
  Lock,
  ArrowRight
} from "lucide-react";
import { useFormValidation } from "@/hooks/useFormValidation";
import { footerCTASchema } from "@/lib/validation";
import FieldError from "@/components/auth/FieldError";

export default function FooterCTA() {
  const [size, setSize] = useState("50-100");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const form = useFormValidation({
    initialValues: { name: "", email: "", phone: "" },
    schema: footerCTASchema,
    onSubmit: (values) => {
      setLoading(true);
      // Simulate API call
      setTimeout(() => {
        setLoading(false);
        setSubmitted(true);
      }, 1200);
    },
  });

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Fire confetti only if form is valid
    const currentErrors = Object.keys(footerCTASchema).some(
      (key) => form.errors[key] !== null
    );

    if (!currentErrors) {
      const confettiModule = await import("canvas-confetti");
      const confetti = confettiModule.default;
      
      const submitter = (e.nativeEvent as any).submitter as HTMLElement | undefined;
      if (submitter) {
        const rect = submitter.getBoundingClientRect();
        const x = rect.left + rect.width / 2;
        const y = rect.top + rect.height / 2;
        confetti({
          particleCount: 80,
          spread: 60,
          origin: { x: x / window.innerWidth, y: y / window.innerHeight },
          colors: ['#3B82F6', '#60A5FA', '#FFFFFF', '#10B981']
        });
      } else {
        confetti({ particleCount: 80, spread: 60, colors: ['#3B82F6', '#60A5FA', '#FFFFFF', '#10B981'] });
      }
    }

    form.handleSubmit(e);
  };

  return (
    <section id="demo" className="py-20 md:py-28 bg-white dark:bg-black text-slate-900 dark:text-slate-100 overflow-hidden relative">
      {/* Background Radial Light */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_60%_at_50%_50%,rgba(37,99,235,0.04),transparent_60%)] dark:bg-[radial-gradient(ellipse_60%_60%_at_50%_50%,rgba(37,99,235,0.06),transparent_60%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

          {/* LEFT: Persuasive copy & Trust points */}
          <div className="lg:col-span-6 space-y-8">
            <div>
              <span className="text-xs font-bold text-blue-600 dark:text-blue-400 uppercase tracking-widest bg-blue-50 dark:bg-blue-900/50 border border-blue-100 dark:border-blue-900 px-3 py-1 rounded-full">
                Schedule Consultation
              </span>
              <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-slate-900 dark:text-white mt-4 mb-4">
                Deploy A4Tool HRMS in 7 Days.
              </h2>
              <p className="text-base text-slate-600 dark:text-slate-400 leading-relaxed">
                Take a 20-minute product tour with our solution engineer. See how we automate payroll setups, configure biometric API triggers, and restructure tax modules for your specific team structure.
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex gap-3">
                <div className="p-2 bg-blue-50 dark:bg-blue-900/45 border border-blue-100 dark:border-blue-900/60 rounded-lg text-blue-600 dark:text-blue-400 shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-900 dark:text-white">Same-Day Sandbox Account</h4>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">We create a simulated testing environment pre-loaded with mock EPFO/TDS logs for your evaluation.</p>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="p-2 bg-blue-50 dark:bg-blue-900/45 border border-blue-100 dark:border-blue-900/60 rounded-lg text-blue-600 dark:text-blue-400 shrink-0">
                  <Users className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-900 dark:text-white">Complimentary Statutory Audit</h4>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">Our chartered advisors inspect your current CTC structures and PF filings for legacy error vulnerabilities free of charge.</p>
                </div>
              </div>
            </div>

            {/* Direct Connect */}
            <div className="pt-6 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center gap-6 text-xs text-slate-600 dark:text-slate-400">
              <div className="flex items-center gap-2">
                <PhoneCall className="w-4 h-4 text-slate-400 dark:text-slate-500" />
                <span>Direct Line: <strong className="text-slate-900 dark:text-white">+91 9630303150</strong></span>
              </div>
              <div className="flex items-center gap-2">
                <Lock className="w-4 h-4 text-slate-400 dark:text-slate-500" />
                <span>Encrypted SSL submissions</span>
              </div>
            </div>
          </div>

          {/* RIGHT: Booking Sandbox / Interactive Form */}
          <div className="lg:col-span-6">
            <div className="border border-slate-100 dark:border-border-muted rounded-2xl bg-white dark:bg-card/50 p-6 md:p-8 shadow-[0_0_40px_-10px_rgba(59,130,246,0.5)] relative h-[620px] sm:h-[480px] lg:h-[500px] flex flex-col justify-center">

              <AnimatePresence mode="wait">
                {!submitted ? (
                  <motion.form
                    key="form"
                    onSubmit={handleFormSubmit}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="space-y-4"
                    noValidate
                  >
                    <div className="mb-4">
                      <h3 className="text-lg font-bold text-slate-900 dark:text-white">Book Product Walkthrough</h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Select a time and verify details for your company sandbox.</p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1">
                      <div>
                        <label className="block text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase mb-1.5">FULL NAME</label>
                        <input
                          type="text"
                          value={form.values.name}
                          onChange={form.handleChange("name")}
                          onBlur={form.handleBlur("name")}
                          placeholder="e.g. Amit Verma"
                          className={`w-full bg-white dark:bg-black border-2 dark:border focus:outline-none rounded-xl dark:rounded-lg px-3 py-2.5 dark:py-2 text-sm dark:text-xs text-slate-900 dark:text-white transition-all ${form.hasError("name")
                            ? "border-red-200 dark:border-red-400/80 focus:border-red-500 dark:focus:border-red-400 focus:ring-4 dark:focus:ring-0 focus:ring-red-500/10"
                            : "border-blue-100 dark:border-white/10 focus:border-blue-600 dark:focus:border-blue-500 focus:ring-4 dark:focus:ring-0 focus:ring-blue-600/10"
                            }`}
                        />
                        <FieldError message={form.getFieldError("name")} />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase mb-1.5">WORK EMAIL</label>
                        <input
                          type="email"
                          value={form.values.email}
                          onChange={form.handleChange("email")}
                          onBlur={form.handleBlur("email")}
                          placeholder="e.g. a.verma@company.com"
                          className={`w-full bg-white dark:bg-black border-2 dark:border focus:outline-none rounded-xl dark:rounded-lg px-3 py-2.5 dark:py-2 text-sm dark:text-xs text-slate-900 dark:text-white transition-all ${form.hasError("email")
                            ? "border-red-200 dark:border-red-400/80 focus:border-red-500 dark:focus:border-red-400 focus:ring-4 dark:focus:ring-0 focus:ring-red-500/10"
                            : "border-blue-100 dark:border-white/10 focus:border-blue-600 dark:focus:border-blue-500 focus:ring-4 dark:focus:ring-0 focus:ring-blue-600/10"
                            }`}
                        />
                        <FieldError message={form.getFieldError("email")} />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1">
                      <div>
                        <label className="block text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase mb-1.5">PHONE NUMBER</label>
                        <input
                          type="tel"
                          value={form.values.phone}
                          onChange={form.handleChange("phone")}
                          onBlur={form.handleBlur("phone")}
                          placeholder="e.g. +91 99999 99999"
                          className={`w-full bg-white dark:bg-black border-2 dark:border focus:outline-none rounded-xl dark:rounded-lg px-3 py-2.5 dark:py-2 text-sm dark:text-xs text-slate-900 dark:text-white transition-all ${form.hasError("phone")
                            ? "border-red-200 dark:border-red-400/80 focus:border-red-500 dark:focus:border-red-400 focus:ring-4 dark:focus:ring-0 focus:ring-red-500/10"
                            : "border-blue-100 dark:border-white/10 focus:border-blue-600 dark:focus:border-blue-500 focus:ring-4 dark:focus:ring-0 focus:ring-blue-600/10"
                            }`}
                        />
                        <FieldError message={form.getFieldError("phone")} />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase mb-1.5">COMPANY SIZE</label>
                        <select
                          value={size}
                          onChange={(e) => setSize(e.target.value)}
                          className="w-full bg-white dark:bg-black border-2 dark:border border-blue-100 dark:border-white/10 focus:border-blue-600 dark:focus:border-blue-500 focus:ring-4 dark:focus:ring-0 focus:ring-blue-600/10 focus:outline-none rounded-xl dark:rounded-lg px-3 py-2.5 dark:py-2 text-sm dark:text-xs text-slate-900 dark:text-white transition-all"
                        >
                          <option value="10-50">10 - 50 Employees</option>
                          <option value="50-100">50 - 100 Employees</option>
                          <option value="100-250">100 - 250 Employees</option>
                          <option value="250-1000">250 - 1,000 Employees</option>
                          <option value="1000+">1,000+ Employees</option>
                        </select>
                        {/* Spacer to match FieldError height on other columns */}
                        <div className="h-4 mt-1" />
                      </div>
                    </div>

                    <div className="p-3 bg-slate-50 dark:bg-black border border-slate-200 dark:border-white/10 rounded-xl dark:rounded-lg flex items-center justify-between text-xs text-slate-600 dark:text-slate-400">
                      <span className="flex items-center gap-1.5"><ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-500" /> Data stored in India</span>
                      <span>GDPR & SOC2 Ready</span>
                    </div>

                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full inline-flex items-center justify-center gap-2 py-3.5 dark:py-3 bg-blue-600 hover:bg-blue-700 dark:hover:bg-blue-500 disabled:bg-blue-400 dark:disabled:bg-blue-800 text-white font-bold rounded-xl text-sm dark:text-xs md:dark:text-sm transition-all shadow-sm dark:shadow-md dark:shadow-blue-500/10 cursor-pointer"
                    >
                      {loading ? (
                        <span>Configuring Sandbox...</span>
                      ) : (
                        <>
                          <span>Schedule Demo & Sandbox Access</span>
                          <ArrowRight className="w-4 h-4" />
                        </>
                      )}
                    </button>
                  </motion.form>
                ) : (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-10 space-y-4"
                  >
                    <div className="w-12 h-12 rounded-full bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/30 flex items-center justify-center text-emerald-600 dark:text-emerald-400 mx-auto">
                      <CheckCircle className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-slate-900 dark:text-white">Demo Scheduled Successfully!</h3>
                      <p className="text-xs text-slate-600 dark:text-slate-400 mt-2 max-w-sm mx-auto leading-relaxed">
                        Thank you, {form.values.name}. We've sent a custom invitation link to <strong>{form.values.email}</strong>. Our Solution Chartered Advisor will call you within 2 business hours.
                      </p>
                    </div>

                    <div className="p-4 border border-slate-200 dark:border-white/10 rounded-xl bg-slate-50 dark:bg-black text-left text-xs space-y-2 text-slate-700 dark:text-slate-300">
                      <span className="text-[10px] font-bold text-slate-500 uppercase block">Calendar invites details:</span>
                      <div>• Session: <strong>A4Tool HRMS Sandbox Runthrough</strong></div>
                      <div>• Duration: <strong>20 Minutes</strong></div>
                      <div>• Platform: <strong>Google Meet / Sandbox Live</strong></div>
                    </div>

                    <button
                      onClick={() => setSubmitted(false)}
                      className="text-xs text-slate-500 hover:text-slate-900 dark:hover:text-white underline cursor-pointer"
                    >
                      Need to reschedule or change details?
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
