"use client";

import { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FooterCTA from "@/components/FooterCTA";
import TestimonialsSection from "@/components/testimonial";
import { ModuleKey } from "@/components/Onboarding";
import { Shield, Layers, Layout, Sparkles, Globe, Cpu, Award, ShieldCheck, Target } from "lucide-react";
import Link from "next/link";
import GlareHover from "@/Animations/GlareHover";
import OrgChart from "@/components/org-chart/OrgChart";

export default function AboutUsPage() {
  const [activeSelections, setActiveSelections] = useState<ModuleKey[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("a4tool_selections");
    if (saved) {
      try {
        setActiveSelections(JSON.parse(saved));
      } catch (e) { }
    }
    setHydrated(true);
  }, []);

  const handleUpdateSelections = (selections: ModuleKey[]) => {
    setActiveSelections(selections);
    localStorage.setItem("a4tool_selections", JSON.stringify(selections));
  };

  const handleResetOnboarding = () => {
    localStorage.removeItem("a4tool_onboarded");
    localStorage.removeItem("a4tool_selections");
    window.location.href = "/";
  };

  if (!hydrated) return null;

  const excellenceFeatures = [
    {
      title: "Architectural Automation",
      desc: "Precision-engineered workflows that eliminate manual overhead.",
      icon: Cpu,
      color: "bg-blue-600",
    },
    {
      title: "Vault Security",
      desc: "ISO-27001, PCI Compliance, and SOC2 certified. Military-grade encryption for your most sensitive human capital data.",
      icon: Shield,
      color: "bg-purple-600",
    },
    {
      title: "Infinite Scalability",
      desc: "A foundation built to support organizations of any magnitude.",
      icon: Layers,
      color: "bg-purple-500",
    },
    {
      title: "Standard UX",
      desc: "The A4 standard of design: clean, functional, and undeniably premium.",
      icon: Layout,
      color: "bg-cyan-500",
    },
    {
      title: "Predictive Intelligence",
      desc: "Anticipate organizational needs before they manifest.",
      icon: Sparkles,
      color: "bg-pink-500",
    },
    {
      title: "Global Nexus",
      desc: "Seamlessly connect distributed teams across every timezone.",
      icon: Globe,
      color: "bg-orange-500",
    },
  ];

  const complianceBadges = [
    {
      title: "ISO-27001",
      subtitle: "DATA SECURITY STANDARD",
      icon: Shield,
    },
    {
      title: "PCI DSS",
      subtitle: "PAYMENT COMPLIANCE",
      icon: Award,
    },
    {
      title: "SOC2 Type II",
      subtitle: "OPERATIONAL SECURITY",
      icon: ShieldCheck,
    },
  ];

  return (
    <div className="relative min-h-screen bg-background text-foreground antialiased selection:bg-primary/30 selection:text-primary">
      <Navbar
        activeSelections={activeSelections}
        onUpdateSelections={handleUpdateSelections}
        onResetOnboarding={handleResetOnboarding}
      />

      <main className="relative pt-24 overflow-hidden">

        {/* Subtle background gradient */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[400px] bg-[radial-gradient(ellipse_at_top,rgba(29,78,216,0.05),transparent_60%)] pointer-events-none" />

        {/* HERO SECTION */}
        <section className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center mt-12 mb-20">
          <span className="inline-block py-1 px-3 rounded-full bg-primary/10 text-primary font-bold text-xs sm:text-sm uppercase tracking-wider mb-6">
            The Standard in HR
          </span>
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6 text-foreground">
            Precision Performance
          </h1>
          <p className="text-lg md:text-xl text-text-muted leading-relaxed max-w-3xl mx-auto mb-10">
            A4 Tool is the definitive standard for modern HR. We bring architectural precision to workforce management, helping you scale with intelligent, 3D-optimized workflows.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#demo"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('demo')?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              <GlareHover
                width="auto"
                height="auto"
                background=""
                className="inline-flex items-center justify-center px-8 py-3.5 rounded-xl bg-primary hover:bg-primary-hover text-white font-bold text-base transition-all duration-200 active:scale-95 shadow-lg shadow-primary/25 !border-0"
                borderRadius="0.75rem"
              >
                Book a Demo
              </GlareHover>
            </a>
            <Link
              href="/platform"
              className="inline-flex items-center justify-center px-8 py-3.5 rounded-xl border-2 border-border-muted bg-transparent hover:bg-primary/5 hover:border-primary/30 text-foreground font-bold text-base transition-all duration-200 active:scale-95"
            >
              Explore more
            </Link>
          </div>
        </section>

        {/* ENGINEERED FOR EXCELLENCE (GRID) */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-extrabold text-foreground mb-4">
              Engineered for <br className="md:hidden" /> Excellence
            </h2>
            <p className="text-base md:text-lg text-text-muted max-w-2xl mx-auto">
              Every module in A4 Tool is crafted with the precision of a master architect.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {excellenceFeatures.map((feature, idx) => (
              <div
                key={idx}
                className="p-8 rounded-[2rem] border border-border-muted bg-card shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col items-start group"
              >
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-white ${feature.color} shadow-md mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <feature.icon className="w-7 h-7" strokeWidth={2.5} />
                </div>
                <h3 className="font-bold text-xl text-foreground mb-3">{feature.title}</h3>
                <p className="text-sm text-text-muted leading-relaxed">
                  {feature.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* ENTERPRISE-GRADE COMPLIANCE */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24 relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-12 border-y border-border-muted py-16">
            <div className="lg:w-1/3">
              <h2 className="text-3xl font-extrabold text-foreground mb-4">
                Enterprise-Grade <span className="text-primary">Compliance</span>
              </h2>
              <p className="text-base text-text-muted leading-relaxed">
                A4 Tool is built on a foundation of trust. We maintain the highest industry standards to ensure your data remains yours.
              </p>
            </div>

            <div className="lg:w-2/3 grid grid-cols-1 sm:grid-cols-3 gap-4">
              {complianceBadges.map((badge, idx) => (
                <div key={idx} className="bg-card border border-border-muted rounded-3xl p-6 flex flex-col items-center justify-center text-center shadow-sm hover:border-primary/30 transition-colors">
                  <div className="w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center mb-4">
                    <badge.icon className="w-6 h-6" strokeWidth={2} />
                  </div>
                  <h4 className="font-bold text-foreground text-lg mb-1">{badge.title}</h4>
                  <p className="text-[10px] font-bold tracking-widest text-text-muted uppercase">
                    {badge.subtitle}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* THE A4 VISION */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">

            {/* Left: Vision Card */}
            <div className="order-2 lg:order-1 bg-gradient-to-br from-purple-100 to-fuchsia-50 dark:from-purple-900/40 dark:to-fuchsia-900/20 rounded-[3rem] p-10 md:p-16 text-center border border-purple-200 dark:border-purple-800/30 relative overflow-hidden shadow-xl">
              <div className="absolute inset-0 bg-white/40 dark:bg-black/20 backdrop-blur-3xl rounded-[3rem]" />
              <div className="relative z-10 flex flex-col items-center">
                <div className="w-20 h-20 bg-white dark:bg-card rounded-[1.5rem] flex items-center justify-center text-primary shadow-lg mb-8">
                  <Target className="w-10 h-10" strokeWidth={2.5} />
                </div>
                <h3 className="text-3xl font-extrabold text-foreground mb-4">The A4 Vision</h3>
                <p className="text-base text-foreground/80 font-medium leading-relaxed max-w-sm mx-auto">
                  To define the global standard for how humans and technology collaborate in the workplace.
                </p>
              </div>
            </div>

            {/* Right: Text & Stats */}
            <div className="order-1 lg:order-2">
              <h2 className="text-4xl md:text-5xl font-extrabold text-foreground mb-3">
                Beyond <span className="text-primary">Management.</span>
              </h2>
              <p className="text-xl font-semibold text-text-muted mb-8">
                We build for evolution.
              </p>
              <p className="text-base text-text-muted leading-relaxed mb-10">
                A4 Tool isn't just a platform; it's a philosophy. We believe that HR should be as precise as engineering and as inspiring as art. Our mission is to provide the architectural framework for the next generation of global enterprises.
              </p>

              <div className="grid grid-cols-2 gap-y-8 gap-x-4 border-l-2 border-primary/20 pl-6">
                <div>
                  <div className="text-3xl font-extrabold text-foreground mb-1">100%</div>
                  <div className="text-[10px] font-bold text-text-muted uppercase tracking-widest">Precision</div>
                </div>
                <div>
                  <div className="text-3xl font-extrabold text-foreground mb-1">A4</div>
                  <div className="text-[10px] font-bold text-text-muted uppercase tracking-widest">Standard</div>
                </div>
                <div>
                  <div className="text-3xl font-extrabold text-foreground mb-1">99.99%</div>
                  <div className="text-[10px] font-bold text-text-muted uppercase tracking-widest">Uptime</div>
                </div>
                <div>
                  <div className="text-3xl font-extrabold text-foreground mb-1">24/7</div>
                  <div className="text-[10px] font-bold text-text-muted uppercase tracking-widest">Support</div>
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* ORG CHART SECTION */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24 relative z-10">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-5xl font-extrabold text-foreground mb-4">
              The Architecture of <span className="text-primary">Our Team</span>
            </h2>
            <p className="text-base md:text-lg text-text-muted max-w-2xl mx-auto">
              Meet the minds behind A4 Tool. We operate with the same scalable precision as our product.
            </p>
          </div>
          <div className="w-full h-[500px] lg:h-[700px] rounded-[2rem] border border-border-muted overflow-hidden shadow-xl bg-card">
            <OrgChart />
          </div>
        </section>

        {/* TESTIMONIALS SECTION */}
        <TestimonialsSection />

        {/* FOOTER CTA */}
        <div className="mt-20">
          <FooterCTA />
        </div>

      </main>

      <Footer />
    </div>
  );
}
