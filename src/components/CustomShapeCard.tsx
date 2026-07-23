import React from "react";

interface CustomShapeCardProps {
  children: React.ReactNode;
  className?: string;
  isRelevant?: boolean;
}

export function CustomShapeCard({ children, className = "", isRelevant = false }: CustomShapeCardProps) {
  return (
    <div
      className={`group/card relative w-full flex flex-col h-full cursor-default transition-all duration-300 ease-out hover:-translate-y-1 ${className}`}
    >
      <div
        className={`relative flex flex-col h-full rounded-2xl overflow-hidden transition-all duration-300
          bg-white dark:bg-slate-800/90
          shadow-[0_1px_3px_rgba(0,0,0,0.04),0_1px_2px_rgba(0,0,0,0.02)]
          group-hover/card:shadow-[0_12px_40px_rgba(0,0,0,0.06),0_4px_12px_rgba(0,0,0,0.03)]
          dark:shadow-[0_1px_3px_rgba(0,0,0,0.2)]
          dark:group-hover/card:shadow-[0_12px_40px_rgba(0,0,0,0.3),0_4px_12px_rgba(0,0,0,0.15)]
          border
          ${isRelevant
            ? "border-[#0A66C2]/20 dark:border-blue-500/20 group-hover/card:border-[#0A66C2]/35 dark:group-hover/card:border-blue-500/35"
            : "border-gray-200/60 dark:border-slate-700 group-hover/card:border-gray-300/80 dark:group-hover/card:border-slate-600"
          }`}
      >
        {/* Top accent bar — visible only on relevant cards */}
        {isRelevant && (
          <div className="h-1 w-full bg-gradient-to-r from-[#0A66C2] via-blue-500 to-blue-400 shrink-0" />
        )}

        {/* Ambient background glow for relevant cards */}
        {isRelevant && (
          <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-[#0A66C2]/[0.03] to-transparent pointer-events-none dark:from-blue-500/[0.05]" />
        )}

        {/* Content */}
        <div className="relative z-10 w-full h-full p-6 md:p-7 flex flex-col">
          {children}
        </div>
      </div>
    </div>
  );
}
