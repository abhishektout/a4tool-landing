"use client";

import GlareHover from "@/Animations/GlareHover";

/**
 * AboutHeroCTA — small client island for the About Us hero section.
 * Needed because the smooth-scroll onClick handler can't run in a Server Component.
 */
export default function AboutHeroCTA() {
  return (
    <a
      href="#demo"
      onClick={(e: React.MouseEvent) => {
        e.preventDefault();
        document.getElementById('demo')?.scrollIntoView({ behavior: 'smooth' });
      }}
    >
      <GlareHover
        width="auto"
        height="auto"
        background=""
        className="inline-flex items-center justify-center px-8 py-3.5 rounded-xl bg-primary hover:bg-primary-hover text-white font-bold text-base transition-all duration-200 active:scale-95 shadow-lg shadow-primary/25 !border-0"
        borderRadius="0.75rem"
      >
        Book a Demo
      </GlareHover>
    </a>
  );
}
