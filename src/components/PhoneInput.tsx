import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown, Search } from 'lucide-react';
import { countries, Country } from '@/lib/countries';
import { AnimatePresence, motion } from 'framer-motion';
import { twMerge } from 'tailwind-merge';

interface PhoneInputProps {
  value: string;
  onChange: (value: string) => void;
  onBlur: () => void;
  error?: boolean;
  placeholder?: string;
  className?: string;
}

export default function PhoneInput({ value, onChange, onBlur, error, placeholder = "9876543210", className }: PhoneInputProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState("");
  const dropdownRef = useRef<HTMLDivElement>(null);

  const [selectedCountry, setSelectedCountry] = useState<Country>(() => {
    if (value) {
      const match = countries.find(c => value.startsWith(c.dial_code + " ") || value.startsWith(c.dial_code));
      if (match) return match;
    }
    return countries.find(c => c.code === 'India') || countries[1];
  });

  const [localPhone, setLocalPhone] = useState(() => {
    if (value) {
      const match = countries.find(c => value.startsWith(c.dial_code + " ") || value.startsWith(c.dial_code));
      if (match) {
        return value.replace(new RegExp(`^\\${match.dial_code}\\s*`), '');
      }
      return value;
    }
    return "";
  });

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    // Strip out all non-digit characters
    const newPhone = e.target.value.replace(/\D/g, '');
    setLocalPhone(newPhone);
    onChange(`${selectedCountry.dial_code} ${newPhone}`);
  };

  const handleCountrySelect = (country: Country) => {
    setSelectedCountry(country);
    setIsOpen(false);
    setSearch("");
    onChange(`${country.dial_code} ${localPhone}`);
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const filteredCountries = countries.filter(c =>
    c.name.toLowerCase().includes(search.toLowerCase()) ||
    c.dial_code.includes(search)
  );

  return (
    <div className={twMerge("relative flex items-center w-full bg-[#021A2C] border transition-all rounded-xl lg:rounded-lg",
      error ? "border-red-400 focus-within:border-red-400 focus-within:ring-4 focus-within:ring-red-500/10"
        : "border-[#133A5A] focus-within:border-[#00E570] focus-within:ring-4 focus-within:ring-[#00E570]/10",
      className)}
      ref={dropdownRef}
    >
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-1.5 pl-3 pr-2 py-2.5 lg:py-2 text-sm lg:text-xs text-white bg-[#0B253A] rounded-l-xl lg:rounded-l-lg border-r border-[#133A5A] hover:bg-[#133A5A] transition-colors flex-shrink-0"
      >
        <span className="text-base leading-none">{selectedCountry.flag}</span>
        <span className="font-medium">{selectedCountry.dial_code}</span>
        <ChevronDown className="w-3.5 h-3.5 text-[#9BA9B4]" />
      </button>

      <input
        type="tel"
        value={localPhone}
        onChange={handlePhoneChange}
        onBlur={onBlur}
        placeholder={placeholder}
        className="flex-1 bg-transparent border-none focus:outline-none focus:ring-0 px-3 py-2.5 lg:py-2 text-sm lg:text-xs text-white min-w-0"
      />

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.15 }}
            className="absolute top-[calc(100%+8px)] left-0 w-72 bg-[#0B253A] border border-[#133A5A] rounded-xl shadow-2xl z-50 overflow-hidden"
          >
            <div className="p-2 border-b border-[#133A5A]">
              <div className="relative">
                <Search className="w-4 h-4 absolute left-2.5 top-1/2 -translate-y-1/2 text-[#9BA9B4]" />
                <input
                  type="text"
                  placeholder="Search country or code..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full bg-[#021A2C] border border-[#133A5A] rounded-lg pl-8 pr-3 py-2 text-xs text-white focus:outline-none focus:border-[#00E570]"
                  onClick={(e) => e.stopPropagation()}
                />
              </div>
            </div>
            <div className="max-h-56 overflow-y-auto p-1 [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:bg-[#133A5A] [&::-webkit-scrollbar-thumb]:rounded-full">
              {filteredCountries.map(country => (
                <button
                  key={country.code}
                  type="button"
                  onClick={() => handleCountrySelect(country)}
                  className="w-full flex items-center gap-3 px-3 py-2 hover:bg-[#021A2C] rounded-lg text-left transition-colors"
                >
                  <span className="text-base leading-none">{country.flag}</span>
                  <span className="text-xs font-medium text-white w-10">{country.dial_code}</span>
                  <span className="text-xs text-[#9BA9B4] truncate">{country.name}</span>
                </button>
              ))}
              {filteredCountries.length === 0 && (
                <div className="text-center py-4 text-xs text-[#9BA9B4]">No countries found</div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
