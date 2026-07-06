"use client";

import { useState } from "react";
import { Check, Sparkles } from "lucide-react";

export default function Pricing() {
  const [employees, setEmployees] = useState(10);
  
  const services = [
    { id: "core", name: "Core HR", pricePerEmployee: 10 },
    { id: "payroll", name: "Payroll", pricePerEmployee: 10 },
    { id: "attendance", name: "Attendance", pricePerEmployee: 10 },
    { id: "performance", name: "Performance", pricePerEmployee: 10 },
    { id: "recruitment", name: "Recruitment", pricePerEmployee: 10 },
    { id: "expenses", name: "Expenses", pricePerEmployee: 10 },
  ];

  const [selectedServices, setSelectedServices] = useState(["core"]);

  const toggleService = (id: string) => {
    if (selectedServices.includes(id)) {
      if (selectedServices.length > 1) {
        setSelectedServices(selectedServices.filter(s => s !== id));
      }
    } else {
      setSelectedServices([...selectedServices, id]);
    }
  };

  const totalPricePerEmployee = selectedServices.length * 10;
  const estimatedMonthly = employees * totalPricePerEmployee;

  return (
    <section id="pricing" className="py-8 md:py-12 bg-background border-y border-border-muted transition-colors duration-250 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
      <div className="absolute -top-48 -left-48 w-96 h-96 bg-primary/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-48 -right-48 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-0">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold text-primary uppercase tracking-widest bg-primary/5 border border-primary/10 px-3 py-1 rounded-full mb-4 inline-block">
            Transparent Pricing
          </span>
          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-foreground mb-6">
            Pricing tailored to your needs
          </h2>
          <p className="text-lg text-text-muted">
            An all-in-one platform for HR, Payroll, and Finance. Start with Core, add more as you grow. 
          </p>
        </div>

        {/* Pricing Calculator */}
        <div className="bg-card border border-border-muted rounded-3xl shadow-2xl p-6 md:p-10 mb-16 backdrop-blur-sm">
          
          <div className="flex flex-col lg:flex-row gap-12">
            
            {/* Left Column: Configuration */}
            <div className="flex-1 space-y-12">
              
              {/* Employee Slider */}
              <div>
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-xl md:text-2xl font-bold text-foreground">How big is your organization?</h3>
                  <div className="bg-primary/10 text-primary px-4 py-1.5 rounded-full text-sm font-bold border border-primary/20 whitespace-nowrap">
                    {employees} Employees
                  </div>
                </div>
                
                <div className="relative pt-4 pb-8">
                  <input
                    type="range"
                    min="10"
                    max="500"
                    value={employees}
                    onChange={(e) => setEmployees(parseInt(e.target.value))}
                    className="w-full h-2.5 bg-slate-200 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer focus:outline-none [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-6 [&::-webkit-slider-thumb]:h-6 [&::-webkit-slider-thumb]:bg-primary [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:shadow-lg [&::-webkit-slider-thumb]:cursor-pointer [&::-moz-range-thumb]:w-6 [&::-moz-range-thumb]:h-6 [&::-moz-range-thumb]:bg-primary [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:shadow-lg [&::-moz-range-thumb]:cursor-pointer [&::-moz-range-thumb]:appearance-none"
                    style={{
                      backgroundSize: `${((employees - 10) / 490) * 100}% 100%`,
                      backgroundImage: `linear-gradient(to right, #6366f1, #8b5cf6)`,
                      backgroundRepeat: 'no-repeat'
                    }}
                  />
                  <div className="flex justify-between text-sm text-text-muted mt-5 font-bold px-1">
                    <span>10</span>
                    <span>125</span>
                    <span>250</span>
                    <span>375</span>
                    <span>500+</span>
                  </div>
                </div>
              </div>

              {/* Services Selection */}
              <div>
                <h3 className="text-xl md:text-2xl font-bold text-foreground mb-6">Select Services</h3>
                <p className="text-sm text-text-muted mb-6">Choose the modules you need. ₹10 per employee for each service.</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {services.map((service) => {
                    const isSelected = selectedServices.includes(service.id);
                    return (
                      <div 
                        key={service.id}
                        onClick={() => toggleService(service.id)}
                        className={`p-4 rounded-xl border-1 cursor-pointer transition-all duration-200 flex items-center justify-between group ${
                          isSelected 
                            ? "border-primary bg-primary/5 shadow-sm shadow-primary/10" 
                            : "border-border-muted bg-background/50 hover:border-primary/50"
                        }`}
                      >
                        <div className="flex items-center gap-4">
                          <div className={`w-6 h-6 rounded-full flex items-center justify-center transition-colors ${
                            isSelected ? "bg-primary text-white border-primary" : "bg-transparent border-2 border-slate-300 dark:border-slate-600 group-hover:border-primary/50"
                          }`}>
                            {isSelected && <div className="w-2.5 h-2.5 rounded-full bg-white" />}
                          </div>
                          <div>
                            <p className={`font-bold text-base ${isSelected ? "text-primary" : "text-foreground"}`}>{service.name}</p>
                          </div>
                        </div>
                        {/* <span className={`text-sm font-bold ${isSelected ? "text-primary" : "text-text-muted"}`}>
                          ₹10
                        </span> */}
                      </div>
                    );
                  })}
                </div>
              </div>

            </div>

            {/* Right Column: Estimate */}
            <div className="w-full lg:w-[420px] shrink-0">
              <div className="bg-gradient-to-br from-slate-900 to-slate-800 text-white rounded-3xl border border-slate-700 p-8 h-full flex flex-col relative overflow-hidden shadow-2xl">
                <div className="absolute top-0 right-0 p-4 opacity-10 pointer-events-none">
                  <Sparkles className="w-32 h-32 text-primary" />
                </div>
                
                <div className="relative z-10">
                  <span className="text-xs font-bold text-primary uppercase tracking-widest bg-primary/20 px-3 py-1 rounded-full mb-3 inline-block">
                    Your Estimate
                  </span>
                  <h3 className="text-2xl font-bold mb-1">Estimated Monthly Plan</h3>
                  <p className="text-slate-400 text-sm mb-5">Instant estimate based on your team size and selected modules.</p>
                  
                  <div className="flex items-end gap-2 mb-1">
                    <span className="text-5xl font-black text-white">₹{estimatedMonthly.toLocaleString()}</span>
                    <span className="text-slate-400 font-medium mb-1">/ month</span>
                  </div>
                  
                  <div className="space-y-2 mt-5 pt-4 border-t border-slate-700">
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-slate-400">Rate per employee</span>
                      <span className="font-bold text-white text-lg">₹{totalPricePerEmployee}</span>
                    </div>
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-slate-400">Total Employees</span>
                      <span className="font-bold text-white text-lg">{employees}</span>
                    </div>
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-slate-400">Modules Selected</span>
                      <span className="font-bold text-white text-lg">{selectedServices.length}</span>
                    </div>
                  </div>

                  <div className="mt-5 pt-4 border-t border-slate-700 grid grid-cols-2 gap-y-3 gap-x-2">
                    {selectedServices.map(id => {
                      const service = services.find(s => s.id === id);
                      return (
                        <div key={id} className="flex items-center gap-2 text-sm text-slate-300">
                          <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                          <span className="truncate">{service?.name}</span>
                        </div>
                      );
                    })}
                  </div>

                  <button className="w-full mt-5 bg-primary hover:bg-primary-hover text-white font-bold py-4 px-6 rounded-xl shadow-lg shadow-primary/25 transition-all active:scale-[0.98]">
                    Continue
                  </button>
                </div>
              </div>
            </div>
            
          </div>
        </div>

        {/* Enterprise Plan */}
        <div className="bg-card border border-border-muted rounded-3xl shadow-xl p-8 md:p-10 backdrop-blur-sm flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="text-xs font-bold text-primary uppercase tracking-widest bg-primary/10 border border-primary/20 px-3 py-1 rounded-full">
                For 500+ Employees
              </span>
              <h3 className="text-2xl md:text-3xl font-extrabold text-foreground">Enterprise Plan</h3>
            </div>
            <p className="text-text-muted max-w-2xl text-lg">
              Get dedicated account management, custom module development, direct banking APIs, SOC2/ISO audit log rooms, and volume pricing tailored for scale.
            </p>
          </div>
          <button className="w-full md:w-auto whitespace-nowrap bg-foreground hover:opacity-90 text-background font-bold py-4 px-8 rounded-xl shadow-lg transition-all active:scale-[0.98]">
            Contact Sales
          </button>
        </div>

      </div>
    </section>
  );
}
