import React, { useState, useRef, useEffect } from "react";
import { Check, ChevronDown, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

const SERVICES = [
  "Payroll Management",
  "Performance & Growth",
  "Time Tracking & Attendance",
  "Recruitment & Onboarding",
  "Asset Management",
  "Billing & Payments",
  "Offboarding & F&F",
  "Data Security & Compliance",
];

interface ServicesMultiSelectProps {
  selected: string[];
  onChange: (selected: string[]) => void;
}

export default function ServicesMultiSelect({ selected, onChange }: ServicesMultiSelectProps) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const toggle = (service: string) => {
    onChange(
      selected.includes(service)
        ? selected.filter((s) => s !== service)
        : [...selected, service]
    );
  };

  const remove = (service: string, e: React.MouseEvent) => {
    e.stopPropagation();
    onChange(selected.filter((s) => s !== service));
  };

  return (
    <div className="w-full relative" ref={ref}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className={`w-full min-h-[44px] lg:min-h-[40px] flex items-center justify-between gap-2 px-3 py-2.5 lg:py-2 bg-[#021A2C] border transition-all rounded-xl lg:rounded-lg text-left focus:outline-none ${open ? 'border-[#00E570] ring-4 ring-[#00E570]/10' : 'border-[#133A5A] hover:border-[#1F4C73]'}`}
      >
        <div className="flex flex-wrap gap-1.5 flex-1 items-center">
          {selected.length === 0 ? (
            <span className="text-[#9BA9B4] text-sm lg:text-xs">
              Select services...
            </span>
          ) : (
            selected.map((service) => (
              <span
                key={service}
                className="flex items-center gap-1 bg-[#00E570]/10 border border-[#00E570]/20 text-[#00E570] text-[10px] font-bold pl-2 pr-1 py-1 rounded-md"
              >
                {service}
                <span
                  role="button"
                  tabIndex={0}
                  onClick={(e) => remove(service, e)}
                  className="hover:bg-[#00E570]/20 rounded p-0.5 cursor-pointer transition-colors"
                >
                  <X size={12} />
                </span>
              </span>
            ))
          )}
        </div>
        <ChevronDown
          size={16}
          className={`text-[#9BA9B4] shrink-0 transition-transform ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.ul
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.15 }}
            className="absolute z-50 top-[calc(100%+8px)] left-0 w-full bg-[#0B253A] border border-[#133A5A] rounded-xl shadow-2xl py-1 max-h-56 overflow-y-auto [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:bg-[#133A5A] [&::-webkit-scrollbar-thumb]:rounded-full"
          >
            {SERVICES.map((service) => {
              const isSelected = selected.includes(service);
              return (
                <li
                  key={service}
                  onClick={() => toggle(service)}
                  className="flex items-center justify-between gap-2 px-3 py-2 text-xs text-white hover:bg-[#021A2C] cursor-pointer transition-colors"
                >
                  <span>{service}</span>
                  {isSelected && (
                    <Check size={14} className="text-[#00E570] shrink-0" />
                  )}
                </li>
              );
            })}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}
