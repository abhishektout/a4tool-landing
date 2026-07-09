"use client";

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, Moon, Sun } from 'lucide-react';
import OrgChart from '@/components/org-chart/OrgChart';

export default function OrgChartPage() {
  const [theme, setTheme] = useState<"light" | "dark">("dark");
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    const savedTheme = localStorage.getItem("a4tool_theme") as "light" | "dark";
    if (savedTheme) {
      setTheme(savedTheme);
      document.documentElement.classList.toggle("dark", savedTheme === "dark");
    }
  }, []);

  const toggleTheme = () => {
    const nextTheme = theme === "dark" ? "light" : "dark";
    if (nextTheme === "dark") {
      document.documentElement.classList.add("dark");
      localStorage.setItem("a4tool_theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("a4tool_theme", "light");
    }
    setTheme(nextTheme);
  };

  if (!isMounted) return null; // Avoid hydration mismatch

  return (
    <div className="w-full h-screen bg-background text-foreground flex flex-col relative transition-colors duration-500 overflow-hidden">
      {/* Navbar overlay */}
      <div className="absolute top-0 left-0 w-full z-50 flex items-center justify-between p-6 pointer-events-none">
        <div className="pointer-events-auto">
          <Link href="/" className="flex items-center gap-2 group p-2 rounded-xl bg-background/50 backdrop-blur-md border border-border-muted/50 hover:bg-bg-card transition-all shadow-sm">
            <ArrowLeft className="w-4 h-4 text-text-muted group-hover:text-foreground transition-colors" />
            <span className="text-sm font-bold text-foreground">Back to Home</span>
          </Link>
        </div>

        <div className="pointer-events-auto">
          <button
            onClick={toggleTheme}
            className="p-3 rounded-xl border border-border-muted/50 bg-background/50 hover:bg-bg-card text-text-muted hover:text-foreground transition-all duration-300 cursor-pointer hover:shadow-md backdrop-blur-md"
            aria-label="Toggle Theme"
          >
            {theme === "light" ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Main interactive chart area */}
      {/*<div className="flex-1 w-full h-full pt-20">
        <OrgChart />
      </div>*/}
      <div className="flex items-center justify-center min-h-screen pt-20">
        <div className="w-[80vw] h-[75vh] border border-slate-200 dark:border-gray-700 rounded-2xl shadow-lg bg-slate-100 dark:bg-slate-900 overflow-hidden">
          <OrgChart />
        </div>
      </div>
    </div>
  );
}
