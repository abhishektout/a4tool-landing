"use client";

import { useEffect, useState, useRef, ReactNode } from "react";
import { motion, AnimatePresence } from "framer-motion";

type ExitVariant = "slideUp" | "fade";

interface A4toolAppearanceProps {
    /** Brand name displayed */
    brandName?: string;
    /** Tagline shown below the brand */
    tagline?: string;
    /** Custom icon element (defaults to a styled first letter) */
    icon?: ReactNode;
    /** Delay before fill starts (ms) */
    fillDelay?: number;
    /** Duration of the fill animation (ms) */
    fillDuration?: number;
    /** Delay before the splash screen hides after fill is complete (ms) */
    exitDelay?: number;
    /** Color of the fill and gradient */
    color?: string;
    /** Track (background) color */
    trackColor?: string;
    /** Thickness of the line in pixels */
    thickness?: number;
    /** Width of the line as a percentage of the container */
    widthPercent?: number;
    /** Background style (e.g. "bg-slate-900") */
    bgClass?: string;
    /** Exit animation style */
    exitVariant?: ExitVariant;
    /** Duration of exit animation (s) */
    exitDuration?: number;
    /** Callback when splash disappears */
    onComplete?: () => void;
    /** Additional container class */
    className?: string;
    /** Additional container style */
    style?: React.CSSProperties;
}

export default function A4toolAppearance({
    brandName = "A4Tool",
    tagline = "The Compliance-First Workforce OS",
    icon,
    fillDelay = 500,
    fillDuration = 2500,
    exitDelay = 400,
    color = "#0A66C2",
    trackColor = "rgba(10, 102, 194, 0.12)",
    thickness = 3,
    widthPercent = 20,
    bgClass = "bg-slate-900",
    exitVariant = "slideUp",
    exitDuration = 0.55,
    onComplete,
    className = "",
    style = {},
}: A4toolAppearanceProps) {
    const [filled, setFilled] = useState(false);
    const [visible, setVisible] = useState(true);
    const [barWidth, setBarWidth] = useState(240);
    const timersRef = useRef<NodeJS.Timeout[]>([]);
    const taglineRef = useRef<HTMLParagraphElement>(null);

    // Calculate when the text animation completes
    const textAnimationDurationMs = (0.15 + (brandName.length - 1) * 0.055 + 0.55) * 1000;
    
    // Ensure the fill starts at least after the text animation is done
    const effectiveFillDelay = Math.max(fillDelay, textAnimationDurationMs);
    const totalDuration = effectiveFillDelay + fillDuration + exitDelay;

    // Default icon if none provided
    const defaultIcon = (
        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#0A66C2] to-blue-800 flex items-center justify-center text-white font-black text-2xl shadow-lg shadow-blue-500/25">
            {brandName.charAt(0)}
        </div>
    );

    useEffect(() => {
        // Prevent scroll while splash is visible
        document.body.style.overflow = "hidden";

        const fillTimer = setTimeout(() => setFilled(true), effectiveFillDelay);
        const hideTimer = setTimeout(() => {
            setVisible(false);
            document.body.style.overflow = "";
            onComplete?.();
        }, totalDuration);

        timersRef.current = [fillTimer, hideTimer];

        return () => {
            timersRef.current.forEach(clearTimeout);
            document.body.style.overflow = "";
        };
    }, [effectiveFillDelay, totalDuration, onComplete]);

    // Match progress bar width to tagline width
    useEffect(() => {
        if (taglineRef.current) {
            setBarWidth(taglineRef.current.offsetWidth);
        }
    }, [tagline]);

    const exitAnimation =
        exitVariant === "slideUp"
            ? { y: "-100%" }
            : exitVariant === "fade"
                ? { opacity: 0 }
                : { y: "-100%" };

    return (
        <AnimatePresence>
            {visible && (
                <motion.div
                    exit={exitAnimation}
                    transition={{ duration: exitDuration, ease: [0.76, 0, 0.24, 1] }}
                    className={`fixed inset-0 z-[9999] flex items-center justify-center ${bgClass} ${className}`}
                    style={style}
                    role="progressbar"
                    aria-valuenow={filled ? 100 : 0}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-label="Loading splash screen"
                >
                    {/* Centered content stack */}
                    <div className="flex flex-col items-center">
                        {/* Brand Logo Row */}
                        <div className="flex items-center gap-3.5 mb-4">
                            <motion.div
                                initial={{ scale: 0.5, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                                aria-hidden
                            >
                                {icon ?? defaultIcon}
                            </motion.div>

                            <div className="overflow-hidden flex items-center h-[42px]">
                                <span className="flex font-extrabold text-[32px] tracking-tight leading-none">
                                    {brandName.split("").map((char, i) => (
                                        <motion.span
                                            key={i}
                                            initial={{ y: "120%", opacity: 0 }}
                                            animate={{ y: "0%", opacity: 1 }}
                                            transition={{
                                                duration: 0.55,
                                                delay: 0.15 + i * 0.055,
                                                ease: [0.22, 1, 0.36, 1],
                                            }}
                                            className="inline-block text-white will-change-transform"
                                            aria-hidden
                                        >
                                            {char}
                                        </motion.span>
                                    ))}
                                </span>
                            </div>
                        </div>

                        {/* Tagline */}
                        <motion.p
                            ref={taglineRef}
                            initial={{ opacity: 0, y: 6 }}
                            animate={{ opacity: 0.45, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
                            className="text-[12px] font-medium text-white/45 tracking-[0.2em] uppercase mb-8 text-center whitespace-nowrap"
                        >
                            {tagline}
                        </motion.p>

                        {/* Progress Bar */}
                        <motion.div
                            initial={{ opacity: 0, scaleX: 0.8 }}
                            animate={{ opacity: 1, scaleX: 1 }}
                            transition={{ duration: 0.4, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
                            className="overflow-hidden"
                            style={{
                                width: barWidth,
                                height: thickness,
                                backgroundColor: trackColor,
                                borderRadius: thickness,
                            }}
                        >
                            <motion.div
                                initial={{ width: "0%" }}
                                animate={{ width: filled ? "100%" : "0%" }}
                                transition={{
                                    duration: fillDuration / 1000,
                                    ease: [0.55, 0.06, 0.68, 0.19],
                                }}
                                className="h-full rounded-full"
                                style={{
                                    background: `linear-gradient(90deg, ${color}, ${color}dd)`,
                                    boxShadow: `0 0 12px ${color}60`,
                                }}
                            />
                        </motion.div>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}