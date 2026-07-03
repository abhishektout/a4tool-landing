"use client";

import { useState } from "react";
import { Check, HelpCircle, Sparkles } from "lucide-react";

export default function Pricing() {
  const [annualBilling, setAnnualBilling] = useState(true);

  // Indian pricing: per employee per month (PEPM)
  const plans = [
    {
      name: "Starter",
      desc: "For growing teams needing accurate payroll & automated statutory calculations.",
      priceMonthly: 60,
      priceAnnual: 49,
      minEmployees: "Min 15 employees",
      cta: "Schedule Starter setup",
      popular: false,
      features: [
        "1-Click Indian Payroll Run",
        "Basic, HRA, Special Allowance custom builder",
        "EPF ECR text file & ESIC Challan generator",
        "Tax Deductions (Old vs New Regime)",
        "Self-Service employee portal (App/Web)",
        "Mobile Geofence attendance (150m check-in)",
        "Standard Email & Chat Support"
      ]
    },
    {
      name: "Growth",
      desc: "For hybrid or multi-site businesses needing advanced roster sync & performance tracking.",
      priceMonthly: 110,
      priceAnnual: 89,
      minEmployees: "Min 25 employees",
      cta: "Get Started with Growth",
      popular: true,
      features: [
        "Everything in Starter plan",
        "Direct API Integration with Biometric hardware",
        "Rotating Shift Roster & Overtime Tracker",
        "IT Hardware Registry (Serial-profile sync)",
        "Candidate eSign portals & statutory Form 11",
        "Rent receipt & HRA tax-proof validations",
        "360 performance reviews & OKR tracker",
        "Priority 2-hour SLA support"
      ]
    },
    {
      name: "Enterprise",
      desc: "For large firms requiring isolated data structures, SOC2 audits, and direct banking APIs.",
      priceMonthly: null, // Custom
      priceAnnual: null,
      minEmployees: "For 200+ employees",
      cta: "Contact Enterprise Desk",
      popular: false,
      features: [
        "Everything in Growth plan",
        "Direct Bank APIs (ICICI/HDFC instant payout)",
        "Dedicated compliance account manager",
        "SOC2/ISO audit log rooms & IP restriction",
        "Custom integration (SAP, Dynamics, Salesforce)",
        "Exit clearances & asset recovery lockdown",
        "99.9% uptime SLA guarantee",
        "Custom salary restructuring advisory"
      ]
    }
  ];

  return (
    <section id="pricing" className="py-20 md:py-28 bg-background border-y border-border-muted transition-colors duration-250">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-bold text-primary uppercase tracking-widest bg-primary/5 border border-primary/10 px-3 py-1 rounded-full">
            Transparent Scaling
          </span>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground mt-4 mb-4">
            Predictable Pricing. Billed Per Employee.
          </h2>
          <p className="text-base text-text-muted">
            No massive setup charges. Pay strictly for active employee seats. Toggle between monthly or annual billing.
          </p>

          {/* Billing Switcher Toggle */}
          <div className="mt-8 flex items-center justify-center gap-3">
            <span className={`text-xs font-semibold ${!annualBilling ? "text-foreground" : "text-text-muted"}`}>Billed Monthly</span>
            <button
              onClick={() => setAnnualBilling(!annualBilling)}
              className="relative w-12 h-6 bg-foreground rounded-full p-0.5 transition-colors cursor-pointer"
            >
              <div className={`w-5 h-5 rounded-full bg-background transition-transform ${annualBilling ? "translate-x-6" : ""}`} />
            </button>
            <div className="flex items-center gap-1.5">
              <span className={`text-xs font-semibold ${annualBilling ? "text-foreground" : "text-text-muted"}`}>Billed Annually</span>
              <span className="px-2 py-0.5 bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 text-[10px] font-extrabold rounded-full uppercase tracking-wider">
                Save 20%
              </span>
            </div>
          </div>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch max-w-6xl mx-auto">
          {plans.map((plan, idx) => {
            const price = annualBilling ? plan.priceAnnual : plan.priceMonthly;
            
            return (
              <div
                key={idx}
                className={`enterprise-card p-6 md:p-8 rounded-2xl flex flex-col justify-between relative bg-card ${
                  plan.popular ? "border-primary shadow-[0_4px_20px_rgba(29,78,216,0.08)] ring-1 ring-primary/20" : ""
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-primary text-white text-[10px] font-extrabold uppercase tracking-widest px-4 py-1 rounded-full shadow-sm flex items-center gap-1">
                    <Sparkles className="w-3 h-3" />
                    <span>Most Preferred Plan</span>
                  </div>
                )}

                <div>
                  <h3 className="text-lg font-extrabold text-foreground">{plan.name}</h3>
                  <p className="text-xs text-text-muted mt-2 min-h-[36px]">{plan.desc}</p>
                  
                  {/* Pricing Output */}
                  <div className="my-6">
                    {price ? (
                      <div>
                        <span className="text-3xl md:text-4xl font-black text-foreground">₹{price}</span>
                        <span className="text-xs font-semibold text-text-muted block mt-1">
                          per employee / month ({plan.minEmployees})
                        </span>
                      </div>
                    ) : (
                      <div>
                        <span className="text-3xl md:text-4xl font-black text-foreground">Custom</span>
                        <span className="text-xs font-semibold text-text-muted block mt-1">
                          Enterprise volume discounts ({plan.minEmployees})
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="h-px bg-border-muted my-6" />

                  {/* Feature Lists */}
                  <ul className="space-y-3.5 text-xs text-text-muted">
                    {plan.features.map((feat, fIdx) => (
                      <li key={fIdx} className="flex items-start gap-2.5">
                        <Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                        <span className="text-foreground/90">{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8">
                  <a
                    href="#demo"
                    className={`w-full inline-flex items-center justify-center py-3 rounded-xl font-bold text-xs md:text-sm transition-all text-center cursor-pointer ${
                      plan.popular
                        ? "bg-primary hover:bg-primary-hover text-white shadow-md shadow-primary/10"
                        : "bg-foreground hover:opacity-90 text-background"
                    }`}
                  >
                    {plan.cta}
                  </a>
                  <p className="text-[10px] text-center text-text-muted mt-2">
                    * No credit card required. Free sandbox setup.
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Pricing Help Footer */}
        <div className="mt-12 text-center text-xs text-text-muted max-w-xl mx-auto flex items-center justify-center gap-1">
          <HelpCircle className="w-4 h-4 text-text-muted" />
          <span>Need customized contract terms, SLAs or self-hosted deployment?</span>
          <a href="#demo" className="text-primary hover:underline font-bold">Talk to corporate sales</a>
        </div>

      </div>
    </section>
  );
}
