"use client";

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
  return <ShapeGrid {...props} />;
}
