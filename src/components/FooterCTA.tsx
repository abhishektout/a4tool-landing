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
  ArrowRight,
  ChevronDown,
  Check
} from "lucide-react";
import { useFormValidation } from "@/hooks/useFormValidation";
import { footerCTASchema } from "@/lib/validation";
import FieldError from "@/components/auth/FieldError";
import PhoneInput from "@/components/PhoneInput";
import ServicesMultiSelect from "@/components/ServicesMultiSelect";

export default function FooterCTA() {
  const today = new Date();
  const minDate = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;

  const [size, setSize] = useState("50-100");
  const [services, setServices] = useState<string[]>([]);
  const [scheduleCall, setScheduleCall] = useState(false);
  const [preferredDate, setPreferredDate] = useState("");
  const [preferredTime, setPreferredTime] = useState("10:00 AM - 11:00 AM");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const form = useFormValidation({
    initialValues: { name: "", email: "", companyName: "", phone: "" },
    schema: footerCTASchema,
    onSubmit: (values) => {
      console.log("Form Submitted:", {
        ...values,
        size,
        services,
        scheduleCall,
        ...(scheduleCall ? { preferredDate, preferredTime } : {})
      });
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
    <section id="demo" className="py-20 md:py-28 bg-[#021a2c] text-slate-100 overflow-hidden relative transition-colors duration-250">
      {/* Background Radial Light */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_60%_at_50%_50%,rgba(0,229,112,0.04),transparent_60%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">

          {/* LEFT: Persuasive copy & Trust points */}
          <div className="lg:col-span-6 space-y-8">
            <div>
              <span className="text-xs font-bold text-[#00E570] uppercase tracking-widest bg-[#00E570]/10 border border-[#00E570]/20 px-3 py-1 rounded-full">
                Schedule Consultation
              </span>
              <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white mt-4 mb-4">
                Deploy A4Tool HRMS in 7 Days.
              </h2>
              <p className="text-base text-[#9BA9B4] leading-relaxed">
                Take a 20-minute product tour with our solution engineer. See how we automate payroll setups, configure biometric API triggers, and restructure tax modules for your specific team structure.
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-[#00E570]/10 border border-[#00E570]/20 rounded-lg text-[#00E570] shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white">Same-Day Sandbox Account</h4>
                  <p className="text-xs text-[#9BA9B4] mt-0.5">We create a simulated testing environment pre-loaded with mock EPFO/TDS logs for your evaluation.</p>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="p-2 bg-[#00E570]/10 border border-[#00E570]/20 rounded-lg text-[#00E570] shrink-0 flex items-center">
                  <Users className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white">Complimentary Statutory Audit</h4>
                  <p className="text-xs text-[#9BA9B4] mt-0.5">Our chartered advisors inspect your current CTC structures and PF filings for legacy error vulnerabilities free of charge.</p>
                </div>
              </div>
            </div>

            {/* Direct Connect */}
            <div className="pt-6 border-t border-[#133A5A] flex flex-wrap items-center gap-6 text-xs text-[#9BA9B4]">
              <a href="tel:+919630303150" className="flex items-center gap-2 hover:text-[#00E570] transition-colors group cursor-pointer">
                <PhoneCall className="w-4 h-4 text-[#9BA9B4] group-hover:text-[#00E570] transition-colors" />
                <span>Direct Line: <strong className="text-white group-hover:text-[#00E570] transition-colors">+91 9630303150</strong></span>
              </a>
              <div className="flex items-center gap-2">
                <Lock className="w-4 h-4 text-[#9BA9B4]" />
                <span>Encrypted SSL submissions</span>
              </div>
            </div>
          </div>

          {/* RIGHT: Booking Sandbox / Interactive Form */}
          <div className="lg:col-span-6">
            <div className="border border-[#133A5A] rounded-[2rem] bg-[#0B253A] p-6 md:p-8 shadow-xl relative min-h-[500px] flex flex-col justify-center">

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
                    <div>
                      <h3 className="text-lg font-bold text-white">Book Product Walkthrough</h3>
                      <p className="text-xs text-[#9BA9B4] mt-0.5">Select a time and verify details for your company sandbox.</p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1">
                      <div>
                        <label className="block text-[10px] font-bold text-[#9BA9B4] uppercase mb-1.5">FULL NAME</label>
                        <input
                          type="text"
                          value={form.values.name}
                          onChange={form.handleChange("name")}
                          onBlur={form.handleBlur("name")}
                          placeholder="e.g. Amit Verma"
                          className={`w-full bg-[#021A2C] border focus:outline-none rounded-xl lg:rounded-lg px-3 py-2.5 lg:py-2 text-sm lg:text-xs text-white transition-all ${form.hasError("name")
                            ? "border-red-400 focus:border-red-400 focus:ring-4 focus:ring-red-500/10"
                            : "border-[#133A5A] focus:border-[#00E570] focus:ring-4 focus:ring-[#00E570]/10"
                            }`}
                        />
                        <FieldError message={form.getFieldError("name")} />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold text-[#9BA9B4] uppercase mb-1.5">WORK EMAIL</label>
                        <input
                          type="email"
                          value={form.values.email}
                          onChange={form.handleChange("email")}
                          onBlur={form.handleBlur("email")}
                          placeholder="e.g. a.verma@company.com"
                          className={`w-full bg-[#021A2C] border focus:outline-none rounded-xl lg:rounded-lg px-3 py-2.5 lg:py-2 text-sm lg:text-xs text-white transition-all ${form.hasError("email")
                            ? "border-red-400 focus:border-red-400 focus:ring-4 focus:ring-red-500/10"
                            : "border-[#133A5A] focus:border-[#00E570] focus:ring-4 focus:ring-[#00E570]/10"
                            }`}
                        />
                        <FieldError message={form.getFieldError("email")} />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold text-[#9BA9B4] uppercase mb-1.5">COMPANY NAME</label>
                      <input
                        type="text"
                        value={form.values.companyName}
                        onChange={form.handleChange("companyName")}
                        onBlur={form.handleBlur("companyName")}
                        placeholder="e.g. Acme Corp"
                        className={`w-full bg-[#021A2C] border focus:outline-none rounded-xl lg:rounded-lg px-3 py-2.5 lg:py-2 text-sm lg:text-xs text-white transition-all ${form.hasError("companyName")
                          ? "border-red-400 focus:border-red-400 focus:ring-4 focus:ring-red-500/10"
                          : "border-[#133A5A] focus:border-[#00E570] focus:ring-4 focus:ring-[#00E570]/10"
                          }`}
                      />
                      <FieldError message={form.getFieldError("companyName")} />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1">
                      <div>
                        <label className="block text-[10px] font-bold text-[#9BA9B4] uppercase mb-1.5">PHONE NUMBER</label>
                        <PhoneInput
                          value={form.values.phone}
                          onChange={(val) => form.setValue("phone", val)}
                          onBlur={form.handleBlur("phone")}
                          error={form.hasError("phone")}
                          placeholder="e.g. 99999 99999"
                        />
                        <FieldError message={form.getFieldError("phone")} />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold text-[#9BA9B4] uppercase mb-1.5">COMPANY SIZE</label>
                        <div className="relative group">
                          <select
                            value={size}
                            onChange={(e) => setSize(e.target.value)}
                            className="w-full appearance-none bg-[#021A2C] border border-[#133A5A] hover:border-[#1F4C73] focus:border-[#00E570] focus:ring-4 focus:ring-[#00E570]/10 focus:outline-none rounded-xl lg:rounded-lg pl-3 pr-10 py-2.5 lg:py-2 text-sm lg:text-xs text-white transition-all cursor-pointer shadow-sm"
                          >
                            <option value="10-50">10 - 50 Employees</option>
                            <option value="50-100">50 - 100 Employees</option>
                            <option value="100-250">100 - 250 Employees</option>
                            <option value="250-1000">250 - 1,000 Employees</option>
                            <option value="1000+">1,000+ Employees</option>
                          </select>
                          <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-[#9BA9B4] group-hover:text-white transition-colors">
                            <ChevronDown className="w-4 h-4" />
                          </div>
                        </div>
                        {/* Spacer to match FieldError height on other columns */}
                        <div className="h-4 mt-1" />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold text-[#9BA9B4] uppercase mb-1.5">SERVICES OF INTEREST</label>
                      <ServicesMultiSelect selected={services} onChange={setServices} />
                      {/* Spacer for consistent bottom margin like FieldError */}
                      <div className="h-4 mt-1" />
                    </div>

                    <div>
                      <label className="flex items-center gap-2 cursor-pointer group">
                        <div className="relative flex items-center justify-center w-4 h-4">
                          <input
                            type="checkbox"
                            checked={scheduleCall}
                            onChange={(e) => setScheduleCall(e.target.checked)}
                            className="peer appearance-none w-4 h-4 border border-[#133A5A] rounded bg-[#021A2C] checked:bg-[#00E570] checked:border-[#00E570] transition-colors focus:outline-none focus:ring-2 focus:ring-[#00E570]/30 cursor-pointer"
                          />
                          <Check className="absolute w-3 h-3 text-[#021A2C] opacity-0 peer-checked:opacity-100 pointer-events-none transition-opacity" strokeWidth={3} />
                        </div>
                        <span className="text-xs font-bold text-[#9BA9B4] group-hover:text-white transition-colors">
                          I want to schedule a preferred date & time for a call/demo (Optional)
                        </span>
                      </label>

                      <AnimatePresence>
                        {scheduleCall && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="overflow-hidden"
                          >
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1 mt-4">
                              <div>
                                <label className="block text-[10px] font-bold text-[#9BA9B4] uppercase mb-1.5">PREFERRED DATE *</label>
                                <input
                                  type="date"
                                  min={minDate}
                                  value={preferredDate}
                                  onChange={(e) => setPreferredDate(e.target.value)}
                                  className="w-full bg-[#021A2C] border border-[#133A5A] focus:border-[#00E570] focus:ring-4 focus:ring-[#00E570]/10 focus:outline-none rounded-xl lg:rounded-lg px-3 py-2.5 lg:py-2 text-sm lg:text-xs text-white transition-all [&::-webkit-calendar-picker-indicator]:invert-[0.8]"
                                />
                                <div className="h-4 mt-1" />
                              </div>
                              <div>
                                <label className="block text-[10px] font-bold text-[#9BA9B4] uppercase mb-1.5">PREFERRED TIME SLOT (IST) *</label>
                                <div className="relative group">
                                  <select
                                    value={preferredTime}
                                    onChange={(e) => setPreferredTime(e.target.value)}
                                    className="w-full appearance-none bg-[#021A2C] border border-[#133A5A] hover:border-[#1F4C73] focus:border-[#00E570] focus:ring-4 focus:ring-[#00E570]/10 focus:outline-none rounded-xl lg:rounded-lg pl-3 pr-10 py-2.5 lg:py-2 text-sm lg:text-xs text-white transition-all cursor-pointer shadow-sm"
                                  >
                                    {/* <option value="" disabled>Select a time slot...</option> */}
                                    <option value="10:00 AM - 11:00 AM">10:00 AM - 11:00 AM</option>
                                    <option value="11:00 AM - 12:00 PM">11:00 AM - 12:00 PM</option>
                                    <option value="12:00 PM - 01:00 PM">12:00 PM - 01:00 PM</option>
                                    <option value="02:00 PM - 03:00 PM">02:00 PM - 03:00 PM</option>
                                    <option value="03:00 PM - 04:00 PM">03:00 PM - 04:00 PM</option>
                                    <option value="04:00 PM - 05:00 PM">04:00 PM - 05:00 PM</option>
                                  </select>
                                  <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-[#9BA9B4] group-hover:text-white transition-colors">
                                    <ChevronDown className="w-4 h-4" />
                                  </div>
                                </div>
                                <div className="h-4 mt-1" />
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>

                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full inline-flex items-center justify-center gap-2 py-3.5 lg:py-3 bg-[#00E570] hover:bg-[#00D065] disabled:bg-[#00E570]/50 text-[#021A2C] font-bold rounded-xl text-sm lg:text-xs md:lg:text-sm transition-all shadow-md shadow-[#00E570]/20 cursor-pointer"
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
                    <div className="w-12 h-12 rounded-full bg-[#00E570]/10 border border-[#00E570]/30 flex items-center justify-center text-[#00E570] mx-auto">
                      <CheckCircle className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-white">Demo Scheduled Successfully!</h3>
                      <p className="text-xs text-[#9BA9B4] mt-2 max-w-sm mx-auto leading-relaxed">
                        Thank you, {form.values.name}. We've sent a custom invitation link to <strong className="text-white">{form.values.email}</strong>. Our Solution Chartered Advisor will call you within 2 business hours.
                      </p>
                    </div>

                    <div className="p-4 border border-[#133A5A] rounded-xl bg-[#021A2C] text-left text-xs space-y-2 text-[#9BA9B4]">
                      <span className="text-[10px] font-bold text-[#9BA9B4] uppercase block mb-2">Calendar invites details:</span>
                      <div>• Session: <strong className="text-white">A4Tool HRMS Sandbox Runthrough</strong></div>
                      <div>• Duration: <strong className="text-white">20 Minutes</strong></div>
                      <div>• Platform: <strong className="text-white">Google Meet / Sandbox Live</strong></div>
                    </div>

                    <button
                      onClick={() => setSubmitted(false)}
                      className="text-xs text-[#00E570] hover:text-[#00D065] underline cursor-pointer"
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
