
import Footer from "@/components/Footer";
import FooterCTA from "@/components/FooterCTA";
import TestimonialsSection from "@/components/testimonial";
import { Shield, Layers, Layout, Sparkles, Globe, Cpu, Award, ShieldCheck, Target } from "lucide-react";
import Link from "next/link";
import AboutHeroCTA from "@/components/AboutHeroCTA";
import OrgChart from "@/components/org-chart/OrgChart";

const excellenceFeatures = [
  {
    title: "Architectural Automation",
    desc: "Precision-engineered workflows that eliminate manual overhead.",
    icon: Cpu,
    color: "bg-blue-50 dark:bg-blue-500/10 text-[#0A66C2] dark:text-blue-400 border-blue-100 dark:border-blue-500/20",
  },
  {
    title: "Vault Security",
    desc: "ISO-27001, PCI Compliance, and SOC2 certified. Military-grade encryption for your most sensitive human capital data.",
    icon: Shield,
    color: "bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-100 dark:border-emerald-500/20",
  },
  {
    title: "Infinite Scalability",
    desc: "A foundation built to support organizations of any magnitude.",
    icon: Layers,
    color: "bg-indigo-50 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border-indigo-100 dark:border-indigo-500/20",
  },
  {
    title: "Standard UX",
    desc: "The A4 standard of design: clean, functional, and undeniably premium.",
    icon: Layout,
    color: "bg-orange-50 dark:bg-orange-500/10 text-orange-600 dark:text-orange-400 border-orange-100 dark:border-orange-500/20",
  },
  {
    title: "Predictive Intelligence",
    desc: "Anticipate organizational needs before they manifest.",
    icon: Sparkles,
    color: "bg-purple-50 dark:bg-purple-500/10 text-purple-600 dark:text-purple-400 border-purple-100 dark:border-purple-500/20",
  },
  {
    title: "Global Nexus",
    desc: "Seamlessly connect distributed teams across every timezone.",
    icon: Globe,
    color: "bg-cyan-50 dark:bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 border-cyan-100 dark:border-cyan-500/20",
  },
];

const complianceBadges = [
  { title: "ISO-27001", subtitle: "DATA SECURITY STANDARD", icon: Shield },
  { title: "PCI DSS", subtitle: "PAYMENT COMPLIANCE", icon: Award },
  { title: "SOC2 Type II", subtitle: "OPERATIONAL SECURITY", icon: ShieldCheck },
];

export default function AboutUsPage() {
  return (
    <div className="relative min-h-screen bg-[#E8F3FC] dark:bg-slate-900/50 text-gray-900 dark:text-white antialiased selection:bg-blue-500/30 selection:text-blue-900 dark:selection:text-blue-100">


      <main className="relative overflow-hidden">

        {/* HERO SECTION */}
        <section className="relative pt-10 pb-12 md:pt-16 md:pb-16 overflow-hidden mb-12">

          <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <span className="text-xs font-bold text-[#0A66C2] dark:text-blue-400 uppercase tracking-widest bg-blue-50 dark:bg-blue-500/10 border border-blue-100 dark:border-blue-500/20 px-3 py-1 rounded-full mb-6 inline-block shadow-sm">
              The Standard in HR
            </span>
            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-gray-900 dark:text-white mb-6">
              Precision Performance
            </h1>
            <p className="text-lg md:text-xl text-gray-600 dark:text-slate-400 leading-relaxed max-w-3xl mx-auto mb-10">
              A4 Tool is the definitive standard for modern HR. We bring architectural precision to workforce management, helping you scale with intelligent, 3D-optimized workflows.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <AboutHeroCTA />
              <Link
                href="/platform"
                className="inline-flex items-center justify-center px-8 py-3.5 rounded-xl border border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-gray-50 dark:hover:bg-slate-700 text-gray-900 dark:text-white font-bold text-base transition-all duration-200 active:scale-95 shadow-sm"
              >
                Explore more
              </Link>
            </div>
          </div>
        </section>

        {/* ENGINEERED FOR EXCELLENCE (GRID) */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-extrabold text-gray-900 dark:text-white mb-4">
              Engineered for <br className="md:hidden" /> Excellence
            </h2>
            <p className="text-base md:text-lg text-gray-600 dark:text-slate-400 max-w-2xl mx-auto">
              Every module in A4 Tool is crafted with the precision of a master architect.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {excellenceFeatures.map((feature, idx) => (
              <div
                key={idx}
                className="p-8 rounded-[2rem] border border-gray-100 dark:border-slate-700 bg-white dark:bg-slate-800 shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col items-start group"
              >
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center border ${feature.color} mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <feature.icon className="w-7 h-7" strokeWidth={2.5} />
                </div>
                <h3 className="font-bold text-xl text-gray-900 dark:text-white mb-3">{feature.title}</h3>
                <p className="text-sm text-gray-600 dark:text-slate-400 leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ENTERPRISE-GRADE COMPLIANCE */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24 relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-12 border-y border-gray-200/60 dark:border-slate-700/60 py-16">
            <div className="lg:w-1/3">
              <h2 className="text-3xl font-extrabold text-gray-900 dark:text-white mb-4">
                Enterprise-Grade <span className="text-[#0A66C2] dark:text-blue-400">Compliance</span>
              </h2>
              <p className="text-base text-gray-600 dark:text-slate-400 leading-relaxed">
                A4 Tool is built on a foundation of trust. We maintain the highest industry standards to ensure your data remains yours.
              </p>
            </div>

            <div className="lg:w-2/3 grid grid-cols-1 sm:grid-cols-3 gap-4">
              {complianceBadges.map((badge, idx) => (
                <div key={idx} className="bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-700 rounded-3xl p-6 flex flex-col items-center justify-center text-center shadow-2xl hover:border-blue-100 dark:hover:border-slate-600 transition-colors relative overflow-hidden z-10">
                  <div className="w-12 h-12 rounded-full bg-blue-50 dark:bg-blue-500/10 text-[#0A66C2] dark:text-blue-400 flex items-center justify-center mb-4 border border-blue-100 dark:border-blue-500/20">
                    <badge.icon className="w-6 h-6" strokeWidth={2} />
                  </div>
                  <h4 className="font-bold text-gray-900 dark:text-white text-lg mb-1">{badge.title}</h4>
                  <p className="text-[10px] font-bold tracking-widest text-gray-500 dark:text-slate-400 uppercase">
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
            <div className="order-2 lg:order-1 bg-white dark:bg-slate-800 rounded-[3rem] p-10 md:p-16 text-center border border-gray-100 dark:border-slate-700 relative overflow-hidden shadow-xl">
              <div className="relative z-10 flex flex-col items-center">
                <div className="w-20 h-20 bg-blue-50 dark:bg-blue-500/10 border border-blue-100 dark:border-blue-500/20 rounded-[1.5rem] flex items-center justify-center text-[#0A66C2] dark:text-blue-400 shadow-lg mb-8">
                  <Target className="w-10 h-10" strokeWidth={2.5} />
                </div>
                <h3 className="text-3xl font-extrabold text-gray-900 dark:text-white mb-4">The A4 Vision</h3>
                <p className="text-base text-gray-600 dark:text-slate-400 font-medium leading-relaxed max-w-sm mx-auto">
                  To define the global standard for how humans and technology collaborate in the workplace.
                </p>
              </div>
            </div>

            {/* Right: Text & Stats */}
            <div className="order-1 lg:order-2">
              <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white mb-6">
                Beyond <span className="text-[#0A66C2] dark:text-blue-400">Management.</span>
              </h2>
              <div className="border-l-2 border-orange-400 dark:border-orange-500 pl-4 py-1 mb-8">
                <p className="text-orange-500 dark:text-orange-400 font-medium italic text-lg md:text-xl">
                  We build for evolution.
                </p>
              </div>
              <p className="text-base text-gray-600 dark:text-slate-400 leading-relaxed mb-10">
                A4 Tool isn&apos;t just a platform; it&apos;s a philosophy. We believe that HR should be as precise as engineering and as inspiring as art. Our mission is to provide the architectural framework for the next generation of global enterprises.
              </p>

              <div className="grid grid-cols-2 gap-y-8 gap-x-4 border-l-2 border-blue-200 dark:border-slate-700 pl-6">
                <div>
                  <div className="text-3xl font-extrabold text-[#0A66C2] dark:text-blue-400 mb-1">100%</div>
                  <div className="text-[10px] font-bold text-gray-500 dark:text-slate-400 uppercase tracking-widest">Precision</div>
                </div>
                <div>
                  <div className="text-3xl font-extrabold text-[#0A66C2] dark:text-blue-400 mb-1">A4</div>
                  <div className="text-[10px] font-bold text-gray-500 dark:text-slate-400 uppercase tracking-widest">Standard</div>
                </div>
                <div>
                  <div className="text-3xl font-extrabold text-[#0A66C2] dark:text-blue-400 mb-1">99.99%</div>
                  <div className="text-[10px] font-bold text-gray-500 dark:text-slate-400 uppercase tracking-widest">Uptime</div>
                </div>
                <div>
                  <div className="text-3xl font-extrabold text-[#0A66C2] dark:text-blue-400 mb-1">24/7</div>
                  <div className="text-[10px] font-bold text-gray-500 dark:text-slate-400 uppercase tracking-widest">Support</div>
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* ORG CHART SECTION */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24 relative z-10">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-5xl font-extrabold text-gray-900 dark:text-white mb-4">
              The Architecture of <span className="text-[#0A66C2] dark:text-blue-400">Our Team</span>
            </h2>
            <p className="text-base md:text-lg text-gray-600 dark:text-slate-400 max-w-2xl mx-auto">
              Meet the minds behind A4 Tool. We operate with the same scalable precision as our product.
            </p>
          </div>
          <div className="w-full h-[500px] lg:h-[700px] rounded-[2rem] border border-gray-100 dark:border-slate-700 overflow-hidden shadow-xl bg-white dark:bg-slate-800">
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
