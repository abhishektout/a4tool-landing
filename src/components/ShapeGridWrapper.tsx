"use client";

import { useState, useEffect } from "react";
import dynamic from "next/dynamic";

const ShapeGrid = dynamic(() => import("@/Animations/ShapeGrid"), {
  ssr: false,
});

interface ShapeGridWrapperProps {
  direction?: "diagonal" | "up" | "right" | "down" | "left";
  speed?: number;
  squareSize?: number;
  borderColor?: string;
  hoverFillColor?: string;
  shape?: "square" | "hexagon" | "circle" | "triangle";
  hoverTrailAmount?: number;
}

/**
 * ShapeGridWrapper — a thin client wrapper so the home page (Server Component)
 * can use `dynamic(…, { ssr: false })` which is only allowed in Client Components.
 */
export default function ShapeGridWrapper(props: ShapeGridWrapperProps) {
  const [shouldRender, setShouldRender] = useState(false);

  useEffect(() => {
    // Delay rendering of canvas by 2000ms to prioritize hydration and TBT metrics
    const timer = setTimeout(() => {
      setShouldRender(true);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  if (!shouldRender) return null;

  return <ShapeGrid {...props} />;
}
