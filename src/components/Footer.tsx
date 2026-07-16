"use client";

import { useState, useEffect, useCallback } from "react";
import Cookies from "js-cookie";
import { ShieldCheck, PhoneCall, Mail, Copy, Check, ArrowUpRight } from "lucide-react";
import GlareHover from "@/Animations/GlareHover";

const LinkedinIcon = ({ className }: { className?: string }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
    <rect x="2" y="9" width="4" height="12"></rect>
    <circle cx="4" cy="4" r="2"></circle>
  </svg>
);

const FacebookIcon = ({ className }: { className?: string }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
  </svg>
);

const InstagramIcon = ({ className }: { className?: string }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
  </svg>
);

const EmailPill = () => {
  const [copied, setCopied] = useState(false);
  const email = "hr@throughouttechnologies.com";

  const handleCopy = (e: React.MouseEvent) => {
    e.preventDefault();
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="relative flex shrink-0">
      <button
        onClick={handleCopy}
        className="group flex items-center h-10 overflow-hidden rounded-xl border border-blue-900/40 bg-[#0d1326] hover:bg-[#111a33] hover:border-blue-800/60 transition-[max-width,background-color,border-color] duration-500 ease-in-out cursor-pointer shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/60 max-w-[40px] md:hover:max-w-[400px]"
        aria-label="Copy email address"
      >
        <div className="flex items-center w-max px-3 h-full">
          <Mail className="w-4 h-4 shrink-0 text-blue-400/70 group-hover:text-blue-300 transition-colors" />

          <span className="opacity-0 md:group-hover:opacity-100 whitespace-nowrap ml-3 mr-auto text-sm text-slate-300 font-medium transition-opacity duration-300 delay-75">
            {email}
          </span>
          <div className="opacity-0 md:group-hover:opacity-100 transition-opacity duration-300 delay-75 shrink-0 pl-3 ml-3 border-l border-blue-900/50">
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5 text-blue-400/70 md:group-hover:text-blue-300 transition-colors" />}
          </div>
        </div>
      </button>

      {/* Mobile Tooltip */}
      <div
        className={`md:hidden absolute bottom-full mb-2 left-1/2 -translate-x-1/2 px-2.5 py-1.5 bg-[#111a33] text-blue-300 text-[10px] font-medium rounded-lg border border-blue-800/60 shadow-xl whitespace-nowrap transition-all duration-200 pointer-events-none flex items-center gap-1.5 ${copied ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-1'}`}
      >
        <Check className="w-3 h-3 text-emerald-400" />
        Email copied
      </div>
    </div>
  );
};

const SocialIcon = ({ href, label, children }: { href: string; label: string; children: React.ReactNode }) => (
  <a
    href={href}
    aria-label={label}
    className="shrink-0 flex items-center justify-center w-10 h-10 rounded-xl border border-blue-900/40 bg-[#0d1326] hover:bg-[#111a33] hover:border-blue-800/60 transition-all duration-300 shadow-sm group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/60"
  >
    {children}
  </a>
);

const FooterHeading = ({ children }: { children: React.ReactNode }) => (
  <h4 className="flex items-center gap-2 text-xs font-bold text-white uppercase tracking-wider mb-5">
    <span className="w-3 h-px bg-blue-500" aria-hidden="true" />
    {children}
  </h4>
);

const FooterLink = ({ href, children }: { href: string; children: React.ReactNode }) => (
  <li>
    <a
      href={href}
      className="inline-block text-slate-400 hover:text-blue-400 transition-colors duration-200 hover:translate-x-0.5 will-change-transform"
    >
      {children}
    </a>
  </li>
);

const TrustBadge = ({ label }: { label: string }) => (
  <div className="flex items-center gap-1.5 text-[10px] font-medium text-blue-300 bg-[#0d1326] px-2.5 py-1.5 rounded-md border border-blue-900/40">
    <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
    <span>{label}</span>
  </div>
);

export default function Footer() {
  const [hasPayroll, setHasPayroll] = useState(false);

  const readSelections = useCallback(() => {
    const saved = Cookies.get("a4tool_selections");
    if (saved) {
      try {
        const selections: string[] = JSON.parse(saved);
        setHasPayroll(selections.includes("payroll") || selections.includes("complete"));
      } catch { setHasPayroll(false); }
    } else {
      setHasPayroll(false);
    }
  }, []);

  useEffect(() => {
    readSelections();
    window.addEventListener("a4tool_selections_updated", readSelections);
    return () => window.removeEventListener("a4tool_selections_updated", readSelections);
  }, [readSelections]);

  return (
    <footer className="relative overflow-hidden bg-[#0a0e1a] text-slate-400 border-t border-blue-950/60 py-14 md:py-20 text-xs md:text-sm">
      {/* Signature accents: hairline glow + soft radial wash, kept subtle and unrepeated elsewhere */}
      <div
        className="pointer-events-none absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-blue-500/50 to-transparent"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -top-48 left-1/2 -translate-x-1/2 w-[640px] h-[420px] rounded-full bg-blue-600/10 blur-[100px]"
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-y-12 lg:gap-x-8 pb-12 mb-12 border-b border-blue-950/60">

          {/* Logo & Info column */}
          <div className="lg:col-span-4 space-y-5">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-white font-bold text-lg">
                A
              </div>
              <span className="font-bold text-lg text-white tracking-tight">
                A4Tool
                <span className="ml-2 text-blue-300 font-semibold text-[10px] tracking-wide border border-blue-800/60 bg-blue-950/50 rounded-full px-2 py-0.5">
                  HRMS
                </span>
              </span>
            </div>

            <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
              India's leading unified workforce management platform. We automate payroll, tracking, attendance, tax withholding (TDS), and hardware assignments for modern Indian businesses.
            </p>

            <div className="space-y-1.5 text-xs text-slate-400 leading-relaxed">
              <div>
                <span className="text-slate-200 font-semibold">Headquarter — </span>
                103, Sanghi Manor, Yeshwant Niwas Rd, Indore, Madhya Pradesh 452003
              </div>
              <div>
                <span className="text-slate-200 font-semibold">Contact — </span>
                hr@throughouttechnologies.com · +91 9630303150
              </div>
            </div>

            <a href="tel:+919630303150" className="inline-flex">
              <GlareHover
                width="auto"
                height="auto"
                className="inline-flex items-center gap-2 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 px-4 py-2.5 rounded-lg border border-blue-600 transition-colors !border-0"
                borderRadius="0.5rem"
                background=""
              >
                <PhoneCall className="w-4 h-4 text-white" />
                <span>Speak to Expert</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-blue-100 group-hover:text-white transition-colors" />
              </GlareHover>
            </a>

            <div className="flex items-center gap-2 pt-1">
              <SocialIcon href="https://www.linkedin.com/company/13326458/admin/dashboard/" label="LinkedIn">
                <LinkedinIcon className="w-4 h-4 text-blue-400/70 group-hover:text-blue-300 transition-colors" />
              </SocialIcon>
              <SocialIcon href="https://www.facebook.com/throughouttechnologies/" label="Facebook">
                <FacebookIcon className="w-4 h-4 text-blue-400/70 group-hover:text-blue-300 transition-colors" />
              </SocialIcon>
              <SocialIcon href="https://www.instagram.com/throughout_technologies/" label="Instagram">
                <InstagramIcon className="w-4 h-4 text-blue-400/70 group-hover:text-blue-300 transition-colors" />
              </SocialIcon>
              <EmailPill />
            </div>

            <div className="flex items-center gap-2 pt-2">
              <TrustBadge label="ISO 27001" />
              <TrustBadge label="SOC2 Type II" />
            </div>
          </div>

          {/* Spacer column for rhythm on large screens */}
          <div className="hidden lg:block lg:col-span-1" aria-hidden="true" />

          {/* Links Column 1: Modules */}
          <div className="lg:col-span-2">
            <FooterHeading>Core Modules</FooterHeading>
            <ul className="space-y-3">
              <FooterLink href="#showcase">Payroll Management</FooterLink>
              <FooterLink href="#showcase">Attendance Management</FooterLink>
              <FooterLink href="#showcase">Recruitment & Onboarding</FooterLink>
              <FooterLink href="#showcase">Performance Management</FooterLink>
              <FooterLink href="#showcase">IT Asset & Device Registry</FooterLink>
              <FooterLink href="#showcase">Full & Final Settlement</FooterLink>
            </ul>
          </div>

          {/* Links Column 2: Industries */}
          <div className="lg:col-span-2">
            <FooterHeading>Industries</FooterHeading>
            <ul className="space-y-3">
              <FooterLink href="#industries">Technology & SaaS</FooterLink>
              <FooterLink href="#industries">Manufacturing</FooterLink>
              <FooterLink href="#industries">Retail & QSR Chains</FooterLink>
              <FooterLink href="#industries">Banking & NBFCs</FooterLink>
              <FooterLink href="#pricing">HR Software for SMEs</FooterLink>
              <FooterLink href="#pricing">Workforce Management</FooterLink>
            </ul>
          </div>

          {/* Links Column 3: Statutory */}
          <div className="lg:col-span-2">
            <FooterHeading>Statutory Links</FooterHeading>
            <ul className="space-y-3">
              <FooterLink href="https://www.epfindia.gov.in/site_en/Online_ECR.php">EPFO ECR Guidelines</FooterLink>
              <FooterLink href="#">ESIC Contribution Slabs</FooterLink>
              <FooterLink href="#">Section 192 Withholding</FooterLink>
              <FooterLink href="#">Indian Labour Codes (2026)</FooterLink>
              {hasPayroll && <FooterLink href="/payroll-calculator">Payroll Calculator</FooterLink>}
              <FooterLink href="#">TDS Calculator</FooterLink>
            </ul>
          </div>

        </div>

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row justify-between items-center md:items-start gap-8 md:gap-6 text-center md:text-left">
          
          {/* Copyright & SEO */}
          <div className="flex flex-col gap-3 order-2 md:order-1 max-w-4xl">
            <span className="text-[11px] text-slate-500">
              © {new Date().getFullYear()} A4Tool Technologies Private Limited. All rights reserved.
            </span>
            <p className="text-[10px] text-slate-600 leading-relaxed">
              HRMS Software India · Payroll Software India · Payroll Calculator · Attendance Management System ·
              Employee Management Software · Compliance Management Software · HR Software for SMEs · Workforce Management Platform
            </p>
          </div>

          {/* Legal Links */}
          <div className="flex flex-wrap justify-center md:justify-end items-center gap-x-5 gap-y-2 text-[11px] text-slate-400 order-1 md:order-2 shrink-0 md:pt-0.5">
            <a href="#" className="hover:text-blue-400 transition-colors">Privacy Policy</a>
            <span className="w-1 h-1 rounded-full bg-blue-900/60" aria-hidden="true" />
            <a href="#" className="hover:text-blue-400 transition-colors">Terms of Service</a>
            <span className="w-1 h-1 rounded-full bg-blue-900/60" aria-hidden="true" />
            <a href="#" className="hover:text-blue-400 transition-colors">Security Protocols</a>
          </div>

        </div>

      </div>
    </footer>
  );
}