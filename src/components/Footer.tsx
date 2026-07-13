"use client";

import { Building2, ShieldCheck, HelpCircle, PhoneCall } from "lucide-react";
import GlareHover from "@/Animations/GlareHover";

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-400 border-t border-slate-900 py-12 md:py-16 text-xs md:text-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-12">
          
          {/* Logo & Info column */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center text-slate-950 font-bold text-lg">
                A
              </div>
              <span className="font-bold text-lg text-white tracking-tight">
                A4Tool <span className="text-blue-400 font-medium text-xs border border-blue-900 rounded px-1.5 py-0.5 ml-1">HRMS</span>
              </span>
            </div>
            
            <p className="text-xs text-slate-500 leading-relaxed max-w-sm">
              A4Tool is India's leading unified workforce management platform. We automate payroll, tracking, attendance, tax withholding (TDS), and hardware assignments for modern Indian businesses.
            </p>

            <div className="space-y-1.5 text-xs text-slate-500">
              <div><strong>Headquarters:</strong> Bangalore, Karnataka, India</div>
              <div><strong>Contact:</strong> compliance@a4tool.com | +91 9999 999 999</div>
            </div>

            <a
              href="tel:+919999999999"
              className="inline-flex -ml-3"
            >
              <GlareHover
                width="auto"
                height="auto"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-400 hover:text-white px-3 py-2 rounded-lg transition-colors !border-0"
                borderRadius="0.5rem"
                background=""
              >
                <PhoneCall className="w-4 h-4 text-slate-400 group-hover:text-white transition-colors" />
                <span>Speak to Expert</span>
              </GlareHover>
            </a>

            <div className="flex items-center gap-4 pt-2">
              <div className="flex items-center gap-1 text-[10px] text-slate-600 bg-slate-900 px-2.5 py-1 rounded border border-slate-900">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
                <span>ISO 27001</span>
              </div>
              <div className="flex items-center gap-1 text-[10px] text-slate-600 bg-slate-900 px-2.5 py-1 rounded border border-slate-900">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
                <span>SOC2 Type II</span>
              </div>
            </div>
          </div>

          {/* Links Column 1: Modules */}
          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-4">Core Modules</h4>
            <ul className="space-y-2.5 text-xs text-slate-500">
              <li><a href="#showcase" className="hover:text-white transition-colors">Payroll Management Software</a></li>
              <li><a href="#showcase" className="hover:text-white transition-colors">Attendance Management System</a></li>
              <li><a href="#showcase" className="hover:text-white transition-colors">Recruitment & Onboarding</a></li>
              <li><a href="#showcase" className="hover:text-white transition-colors">Performance Management Software</a></li>
              <li><a href="#showcase" className="hover:text-white transition-colors">IT Asset & Device Registry</a></li>
              <li><a href="#showcase" className="hover:text-white transition-colors">Full & Final (FNF) Settlement</a></li>
            </ul>
          </div>

          {/* Links Column 2: Industries */}
          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-4">Industries Served</h4>
            <ul className="space-y-2.5 text-xs text-slate-500">
              <li><a href="#industries" className="hover:text-white transition-colors">Technology & SaaS firms</a></li>
              <li><a href="#industries" className="hover:text-white transition-colors">Manufacturing & Core Industry</a></li>
              <li><a href="#industries" className="hover:text-white transition-colors">Retail & QSR Chains</a></li>
              <li><a href="#industries" className="hover:text-white transition-colors">Banking & NBFCs (BFSI)</a></li>
              <li><a href="#pricing" className="hover:text-white transition-colors">HR Software for SMEs</a></li>
              <li><a href="#pricing" className="hover:text-white transition-colors">Workforce Management Platform</a></li>
            </ul>
          </div>

          {/* Links Column 3: Resources */}
          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-4">Statutory Links</h4>
            <ul className="space-y-2.5 text-xs text-slate-500">
              <li><a href="#" className="hover:text-white transition-colors">EPFO ECR Guidelines</a></li>
              <li><a href="#" className="hover:text-white transition-colors">ESIC Contribution Slabs</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Section 192 Tax Withholding</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Indian Labour Codes (2026)</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Gratuity Calculator</a></li>
              <li><a href="#" className="hover:text-white transition-colors">TDS Calculator</a></li>
            </ul>
          </div>

        </div>

        {/* SEO Keyword footer deck */}
        <div className="pt-8 border-t border-slate-900 text-[10px] text-slate-600 space-y-4">
          <div className="flex flex-wrap gap-x-4 gap-y-2">
            <span><strong>Target Keywords:</strong></span>
            <span>HRMS Software India</span>
            <span>•</span>
            <span>Payroll Software India</span>
            <span>•</span>
            <span>Payroll Calculator</span>
            <span>•</span>
            <span>Attendance Management System</span>
            <span>•</span>
            <span>Employee Management Software</span>
            <span>•</span>
            <span>Compliance Management Software</span>
            <span>•</span>
            <span>HR Software for SMEs</span>
            <span>•</span>
            <span>Workforce Management Platform</span>
          </div>

          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 pt-4 border-t border-slate-900/60">
            <span>© {new Date().getFullYear()} A4Tool Technologies Private Limited. All rights reserved.</span>
            <div className="flex gap-4">
              <a href="#" className="hover:underline">Privacy Policy</a>
              <a href="#" className="hover:underline">Terms of Service</a>
              <a href="#" className="hover:underline">Security Protocols</a>
            </div>
          </div>
        </div>

      </div>
    </footer>
  );
}
