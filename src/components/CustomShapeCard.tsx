import React from "react";
import { ArrowRight } from "lucide-react";

interface CustomShapeCardProps {
  children: React.ReactNode;
  className?: string;
  isRelevant?: boolean;
}

export function CustomShapeCard({ children, className = "", isRelevant = false }: CustomShapeCardProps) {
  // Use the exact background color from the provided SVG
  const cardFill = isRelevant ? "#EDF6FF" : "#F8FAFC"; // slightly lighter if not relevant
  const hoverFill = isRelevant ? "url(#hoverGradient)" : "#F1F5F9";

  return (
    <div className={`relative group w-full flex flex-col aspect-[344/452] ${className}`}>
      {/* Background SVG Wrapper */}
      <div className="absolute inset-0 z-0 drop-shadow-sm transition-all duration-300">
        <svg 
          width="100%" 
          height="100%" 
          viewBox="0 0 344 452" 
          fill="none" 
          xmlns="http://www.w3.org/2000/svg" 
          preserveAspectRatio="none"
          className="absolute inset-0 w-full h-full"
        >
          <defs>
            <linearGradient id="hoverGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="var(--hover-grad-1)"></stop>
              <stop offset="70%" stopColor="var(--hover-grad-2)"></stop>
              <stop offset="100%" stopColor="var(--hover-grad-3)"></stop>
            </linearGradient>
          </defs>

          {/* Base Shape */}
          <path 
            d="M324 0C335.046 5.15406e-06 344 8.95431 344 20V376.216C344 385.225 331.122 391.27 322.172 390.239C320.803 390.081 319.411 390 318 390C298.118 390 282 406.092 282 425.943C282 427.325 282.078 428.689 282.23 430.031C283.248 439.009 277.174 452 268.138 452H20C8.95431 452 0 443.046 0 432V20C4.51009e-06 8.95431 8.95431 0 20 0H324Z" 
            className="transition-colors duration-500 fill-current"
            style={{ color: isRelevant ? 'var(--card-active)' : 'var(--card-inactive)' }}
          />

          {/* Hover Gradient Overlay */}
          <path 
            d="M324 0C335.046 5.15406e-06 344 8.95431 344 20V376.216C344 385.225 331.122 391.27 322.172 390.239C320.803 390.081 319.411 390 318 390C298.118 390 282 406.092 282 425.943C282 427.325 282.078 428.689 282.23 430.031C283.248 439.009 277.174 452 268.138 452H20C8.95431 452 0 443.046 0 432V20C4.51009e-06 8.95431 8.95431 0 20 0H324Z" 
            fill="url(#hoverGradient)"
            className="transition-opacity duration-500 opacity-0 group-hover:opacity-100"
          />

          {/* Border Stroke: Transparent by default, turns blue on hover */}
          <path 
            d="M324 0C335.046 5.15406e-06 344 8.95431 344 20V376.216C344 385.225 331.122 391.27 322.172 390.239C320.803 390.081 319.411 390 318 390C298.118 390 282 406.092 282 425.943C282 427.325 282.078 428.689 282.23 430.031C283.248 439.009 277.174 452 268.138 452H20C8.95431 452 0 443.046 0 432V20C4.51009e-06 8.95431 8.95431 0 20 0H324Z" 
            stroke="transparent"
            strokeWidth="2"
            className="group-hover:stroke-[#0183FF] transition-colors duration-500"
          />

          {/* Dotted line indicator removed as per user request */}
          
          {/* Arrow Button */}
          <g className="cursor-pointer">
            {/* The circle from the screenshot: transparent default, blue on hover */}
            <circle cx="318" cy="426" r="26" className="fill-transparent group-hover:fill-[#0183FF] transition-all duration-500"></circle>
            {/* The arrow: points right by default, rotates -45deg to point up-right on hover. Changes from blue to white */}
            <g style={{ transformOrigin: '318px 426px' }} className="transition-all duration-500 group-hover:-rotate-45 text-[#0183FF] group-hover:text-white">
              <path d="M319.111 434.889L328 426L319.111 417.111" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"></path>
              <path d="M308 426H325.778" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"></path>
            </g>
          </g>

        </svg>
      </div>

      {/* Content wrapper */}
      {/* We use careful padding so it aligns with the absolute SVG, adding more padding at the bottom (pb-20 or pb-24) to keep content away from the cutout */}
      <div className="relative z-10 w-full h-full p-6 md:p-8 pb-20 md:pb-24 flex flex-col">
        {children}
      </div>
    </div>
  );
}
