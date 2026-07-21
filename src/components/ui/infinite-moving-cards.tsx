"use client";

import { cn } from "@/lib/utils";
import React, { useEffect, useRef, useState, useCallback } from "react";

export const InfiniteMovingCards = ({
  items,
  direction = "left",
  speed = "fast",
  pauseOnHover = true,
  className,
}: {
  items: {
    quote: string;
    name: string;
    title: string;
  }[];
  direction?: "left" | "right";
  speed?: "fast" | "normal" | "slow";
  pauseOnHover?: boolean;
  className?: string;
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollerRef = useRef<HTMLUListElement>(null);
  const [start, setStart] = useState(false);

  const getSpeedDuration = useCallback(() => {
    if (speed === "fast") return "20s";
    if (speed === "normal") return "40s";
    return "80s";
  }, [speed]);

  const getAnimationDirection = useCallback(() => {
    return direction === "left" ? "forwards" : "reverse";
  }, [direction]);

  useEffect(() => {
    if (!containerRef.current || !scrollerRef.current) return;
    const scroller = scrollerRef.current;

    // Clone items only once
    if (!scroller.hasAttribute("data-cloned")) {
      const scrollerContent = Array.from(scroller.children);
      scrollerContent.forEach((item) => {
        const duplicatedItem = item.cloneNode(true);
        scroller.appendChild(duplicatedItem);
      });
      scroller.setAttribute("data-cloned", "true");
    }

    setStart(true);
  }, []);

  // Build inline animation style for the scroller
  const scrollerStyle: React.CSSProperties = start
    ? {
        animation: `scroll ${getSpeedDuration()} linear infinite ${getAnimationDirection()}`,
      }
    : {};

  return (
    <div
      ref={containerRef}
      className={cn(
        "scroller relative z-20 max-w-7xl overflow-hidden [mask-image:linear-gradient(to_right,transparent,white_20%,white_80%,transparent)]",
        className,
      )}
    >
      {/* Inline keyframes so Tailwind v4 cannot strip them */}
      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes scroll {
          to {
            transform: translate(calc(-50% - 0.5rem));
          }
        }
      `}} />
      <ul
        ref={scrollerRef}
        className={cn(
          "flex w-max min-w-full shrink-0 flex-nowrap gap-4 py-4",
          pauseOnHover && "hover:[animation-play-state:paused]",
        )}
        style={scrollerStyle}
      >
        {items.map((item) => (
          <li
            className="relative w-[350px] max-w-full shrink-0 rounded-[2rem] border border-gray-100 dark:border-slate-700 bg-white dark:bg-slate-800 px-8 py-8 md:w-[450px] shadow-xl hover:-translate-y-1 transition-transform duration-300"
            key={item.name}
          >
            <blockquote>
              <div
                aria-hidden="true"
                className="user-select-none pointer-events-none absolute -top-0.5 -left-0.5 -z-1 h-[calc(100%_+_4px)] w-[calc(100%_+_4px)]"
              ></div>
              <div className="border-l-2 border-orange-400 dark:border-orange-500 pl-4 py-1 mb-6">
                <span className="relative z-20 text-sm md:text-base leading-relaxed font-medium italic text-orange-500 dark:text-orange-400">
                  &ldquo;{item.quote}&rdquo;
                </span>
              </div>
              <div className="relative z-20 flex flex-row items-center border-t border-gray-100 dark:border-slate-700 pt-6">
                <div className="w-12 h-12 bg-gray-100 dark:bg-slate-700 rounded-full flex items-center justify-center shrink-0 overflow-hidden border border-gray-200 dark:border-slate-600 mr-4">
                  <img src={`https://i.pravatar.cc/150?u=${item.name.replace(/ /g, '')}`} alt={item.name} className="w-full h-full object-cover" />
                </div>
                <span className="flex flex-col gap-0.5">
                  <span className="text-sm font-bold text-gray-900 dark:text-white">
                    {item.name}
                  </span>
                  <span className="text-[11px] uppercase tracking-widest font-bold text-[#0A66C2] dark:text-blue-400">
                    {item.title}
                  </span>
                </span>
              </div>
            </blockquote>
          </li>
        ))}
      </ul>
    </div>
  );
};
