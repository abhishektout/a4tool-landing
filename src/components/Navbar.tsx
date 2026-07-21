"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect, useRef } from "react";
import { ModuleKey } from "./Onboarding";
import { Layers, ChevronDown, Check, Settings2, PhoneCall, Sun, Moon, Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import GlareHover from "../Animations/GlareHover";
import { AnimatedThemeToggler } from "./ui/animated-theme-toggler";

interface NavbarProps {
  activeSelections: ModuleKey[];
  onUpdateSelections: (selections: ModuleKey[]) => void;
  onResetOnboarding: () => void;
}

const MODULE_OPTIONS: { key: ModuleKey; label: string }[] = [
  { key: "payroll", label: "Payroll & Compliance" },
  { key: "attendance", label: "Attendance & Workforce" },
  { key: "recruitment", label: "Recruitment & Onboarding" },
  { key: "performance", label: "Performance & Growth" },
  { key: "assets", label: "Asset Management" },
  { key: "experience", label: "Employee Experience" },
];

export default function Navbar({ activeSelections, onUpdateSelections, onResetOnboarding }: NavbarProps) {
  const pathname = usePathname();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [hidden, setHidden] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const lastYRef = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      if (y < 80) {
        setHidden(false);
      } else if (y > lastYRef.current + 5) {
        setHidden(true);
      } else if (y < lastYRef.current - 5) {
        setHidden(false);
      }
      lastYRef.current = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    };

    if (dropdownOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [dropdownOpen]);

  // On mount, check the active theme from the document class list
  useEffect(() => {
    const isDark = document.documentElement.classList.contains("dark");
    setTheme(isDark ? "dark" : "light");
  }, []);

  const handleThemeChange = (newTheme: "light" | "dark") => {
    setTheme(newTheme);
    localStorage.setItem("a4tool_theme", newTheme);
  };

  const toggleSelection = (key: ModuleKey) => {
    let next = [...activeSelections];
    if (key === "complete") {
      if (next.includes("complete")) {
        onUpdateSelections([]);
      } else {
        onUpdateSelections(["complete", "payroll", "attendance", "recruitment", "performance", "assets", "experience"]);
      }
      return;
    }

    if (next.includes("complete")) {
      next = next.filter(k => k !== "complete");
    }

    if (next.includes(key)) {
      next = next.filter(k => k !== key);
    } else {
      next.push(key);
    }

    // Check if all submodules selected
    const subkeys = MODULE_OPTIONS.map(o => o.key);
    const allSelected = subkeys.every(sk => next.includes(sk));
    if (allSelected) {
      next.push("complete");
    }

    onUpdateSelections(next);
  };

  const isSelected = (key: ModuleKey) => activeSelections.includes(key);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 w-full border-b border-gray-100 dark:border-slate-700 bg-[#E8F3FC] dark:bg-slate-900 transition-transform duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] ${hidden ? "-translate-y-full" : "translate-y-0"
          }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          {/* Left side: Logo & Personalization Pill */}
          <div className="flex items-center gap-6">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-white font-bold text-lg tracking-tight shadow-sm shadow-primary/20">
                A
              </div>
              <span className="font-bold text-lg text-gray-900 dark:text-white tracking-tight">
                A4Tool <span className="text-primary font-semibold text-xs border border-primary/20 bg-primary/5 rounded px-1.5 py-0.5 ml-1">HRMS</span>
              </span>
            </Link>

            {/* Personalization Dropdown Control */}
            <div className="relative hidden md:block" ref={dropdownRef}>
              <button
                onClick={() => setDropdownOpen(!dropdownOpen)}
                className="flex items-center gap-1.5 px-3 py-1 rounded-full border border-primary/10 bg-primary/5 hover:bg-primary/10 text-xs font-semibold text-primary transition-all duration-200 active:scale-95 cursor-pointer"
              >

                <Settings2 className="w-3.5 h-3.5" />

                <span>
                  Personalized: {activeSelections.includes("complete") ? "All Modules" : `${activeSelections.filter(k => k !== "complete").length} Modules`}
                </span>
                <ChevronDown className="w-3.5 h-3.5 opacity-60" />
              </button>

              {dropdownOpen && (
                <>
                  <div className={`absolute left-0 mt-2 w-72 rounded-xl border border-gray-100 dark:border-slate-700 p-3 shadow-xl z-20 ${theme === 'dark' ? 'bg-slate-900' : 'bg-white'}`}>
                    <div className="flex justify-between items-center mb-2 pb-2 border-b border-gray-100 dark:border-slate-700">
                      <span className="text-xs font-bold text-gray-600 dark:text-slate-400 uppercase tracking-wider">Workspace Mode</span>
                      <button
                        onClick={() => {
                          onResetOnboarding();
                          setDropdownOpen(false);
                        }}
                        className="text-[10px] text-primary hover:underline font-semibold"
                      >
                        Reset Onboarding
                      </button>
                    </div>
                    <div className="space-y-1">
                      <button
                        onClick={() => toggleSelection("complete")}
                        className={`flex w-full items-center justify-between px-2.5 py-1.5 rounded-lg text-xs font-medium text-left transition-colors ${isSelected("complete")
                          ? "bg-primary/10 text-primary font-semibold"
                          : "hover:bg-[#E8F3FC] dark:bg-slate-900 text-gray-900 dark:text-white"
                          }`}
                      >
                        <span>Complete Suite</span>
                        {isSelected("complete") && <Check className="w-3.5 h-3.5 text-primary" />}
                      </button>
                      <div className="h-px bg-border-muted my-1" />
                      {MODULE_OPTIONS.map((item) => (
                        <button
                          key={item.key}
                          onClick={() => toggleSelection(item.key)}
                          className={`flex w-full items-center justify-between px-2.5 py-1.5 rounded-lg text-xs font-medium text-left transition-colors ${isSelected(item.key)
                            ? "bg-primary/5 text-gray-900 dark:text-white font-semibold"
                            : "hover:bg-[#E8F3FC] dark:bg-slate-900 text-gray-600 dark:text-slate-400 hover:text-gray-900 dark:text-white"
                            }`}
                        >
                          <span>{item.label}</span>
                          {isSelected(item.key) && <Check className="w-3.5 h-3.5 text-primary" />}
                        </button>
                      ))}
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Center: Navigation Links */}
          <nav className="hidden lg:flex items-center gap-8">
            {[
              { href: "/challenges", label: "Challenges" },
              { href: "/solutions", label: "Solutions" },
              { href: "/platform", label: "Platform" },
              { href: "/why-a4tool", label: "Why A4Tool" },
              { href: "/about-us", label: "About Us" },
              { href: "/pricing", label: "Pricing" },
            ].map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-sm transition-colors ${isActive
                    ? "font-bold text-primary"
                    : "font-semibold text-gray-600 dark:text-slate-400 hover:text-gray-900 dark:text-white"
                    }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Right side: CTAs */}
          <div className="flex items-center gap-3">
            {/* Theme Toggler Switch */}
            <AnimatedThemeToggler
              theme={theme}
              onThemeChange={handleThemeChange}
              variant="circle"
              className="p-2 rounded-lg border border-gray-100 dark:border-slate-700 hover:bg-white dark:bg-slate-800 text-gray-600 dark:text-slate-400 hover:text-gray-900 dark:text-white transition-colors cursor-pointer flex items-center justify-center [&_svg]:w-4 [&_svg]:h-4"
              aria-label="Toggle Theme"
            />

            {/*<a
            href="tel:+919999999999"
            className="hidden lg:flex items-center gap-1.5 text-sm font-semibold text-gray-600 dark:text-slate-400 hover:text-gray-900 dark:text-white px-3 py-2 rounded-lg transition-colors"
          >
            <PhoneCall className="w-4 h-4 text-gray-600 dark:text-slate-400" />
            <span>Speak to Expert</span>
          </a>*/}
            <Link
              href="/login"
              className="hidden lg:inline-flex"
            >
              <GlareHover
                width="auto"
                height="auto"
                className="inline-flex items-center justify-center px-4 py-2 rounded-lg bg-primary hover:bg-primary-hover text-white font-bold text-sm transition-all duration-200 active:scale-95 shadow-sm shadow-primary/10 !border-0"
                borderRadius="0.5rem"
                background=""
              >
                Login
              </GlareHover>
            </Link>
            <a
              href="#demo"
              className="hidden lg:inline-flex"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('demo')?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              <GlareHover
                width="auto"
                height="auto"
                className="inline-flex items-center justify-center px-4 py-2 rounded-lg bg-primary hover:bg-primary-hover text-white font-bold text-sm transition-all duration-200 active:scale-95 shadow-sm shadow-primary/10 !border-0"
                borderRadius="0.5rem"
                background=""
              >
                Book Demo
              </GlareHover>
            </a>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-lg border border-gray-100 dark:border-slate-700 hover:bg-white dark:bg-slate-800 text-gray-600 dark:text-slate-400 hover:text-gray-900 dark:text-white transition-colors cursor-pointer"
              aria-label="Toggle Mobile Menu"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu Dropdown */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden border-b border-gray-100 dark:border-slate-700 bg-[#E8F3FC] dark:bg-slate-900 overflow-hidden"
            >
              <div className="px-4 py-4 flex flex-col gap-2">
                {[
                  { href: "/challenges", label: "Challenges" },
                  { href: "/solutions", label: "Solutions" },
                  { href: "/platform", label: "Platform" },
                  { href: "/why-a4tool", label: "Why A4Tool" },
                  { href: "/about-us", label: "About Us" },
                  { href: "/pricing", label: "Pricing" },
                ].map((link) => {
                  const isActive = pathname === link.href;
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`block text-base py-3 px-4 rounded-lg transition-colors ${isActive
                        ? "bg-primary/5 font-bold text-primary"
                        : "font-medium text-gray-600 dark:text-slate-400 hover:bg-white dark:bg-slate-800 hover:text-gray-900 dark:text-white"
                        }`}
                    >
                      {link.label}
                    </Link>
                  );
                })}

                <div className="grid grid-cols-2 gap-3 mt-4 pt-4 border-t border-gray-100 dark:border-slate-700">
                  <Link
                    href="/login"
                    className="col-span-2 block"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    <GlareHover
                      width="100%"
                      height="auto"
                      className="flex w-full items-center justify-center gap-2 text-sm font-semibold text-white bg-primary py-2.5 rounded-lg active:scale-95 transition-transform shadow-sm shadow-primary/20"
                      borderRadius="0.5rem"
                      background=""
                    >
                      <span>Login</span>
                    </GlareHover>
                  </Link>
                  <a
                    href="tel:+91 9630303150"
                    className="flex items-center justify-center gap-2 text-sm font-semibold text-gray-900 dark:text-white bg-white dark:bg-slate-800 border border-gray-100 dark:border-slate-700 py-2.5 rounded-lg active:scale-95 transition-transform"
                  >
                    <PhoneCall className="w-4 h-4 text-gray-600 dark:text-slate-400" />
                    <span>Call Us</span>
                  </a>
                  <a
                    href="#demo"
                    onClick={(e) => {
                      e.preventDefault();
                      setMobileMenuOpen(false);
                      setTimeout(() => {
                        document.getElementById('demo')?.scrollIntoView({ behavior: 'smooth' });
                      }, 100);
                    }}
                    className="flex items-center justify-center gap-2 text-sm font-semibold text-white bg-primary py-2.5 rounded-lg active:scale-95 transition-transform shadow-sm shadow-primary/20"
                  >
                    <span>Book Demo</span>
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
      {/* Spacer to prevent content from hiding behind the fixed navbar */}
      <div className="h-16" />
    </>
  );
}
