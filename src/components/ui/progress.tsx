import * as React from "react";
import { cn } from "@/lib/utils";

interface ProgressProps {
  value: number;
  max?: number;
  className?: string;
  size?: "sm" | "md" | "lg";
  tone?: "accent" | "success" | "warning" | "danger" | "dark";
}

const sizeMap = { sm: "h-1", md: "h-2", lg: "h-3" };

const toneMap = {
  accent: "bg-om-yellow",
  success: "bg-om-success",
  warning: "bg-om-warning",
  danger: "bg-om-danger",
  dark: "bg-om-black",
};

export function Progress({
  value,
  max = 100,
  className,
  size = "md",
  tone = "accent",
}: ProgressProps) {
  const pct = Math.min(100, Math.max(0, (value / max) * 100));
  return (
    <div className={cn("w-full overflow-hidden rounded-full bg-om-black/5", sizeMap[size], className)}>
      <div
        className={cn("h-full rounded-full transition-all duration-500 ease-out", toneMap[tone])}
        style={{ width: `${pct}%` }}
      />
    </div>
  );
}

interface CircularProgressProps {
  value: number;
  size?: number;
  strokeWidth?: number;
  tone?: "accent" | "success" | "warning" | "danger" | "dark";
  children?: React.ReactNode;
  className?: string;
}

const strokeToneMap = {
  accent: "stroke-om-yellow",
  success: "stroke-om-success",
  warning: "stroke-om-warning",
  danger: "stroke-om-danger",
  dark: "stroke-om-black",
};

export function CircularProgress({
  value,
  size = 64,
  strokeWidth = 6,
  tone = "accent",
  children,
  className,
}: CircularProgressProps) {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const pct = Math.min(100, Math.max(0, value));
  const offset = circumference - (pct / 100) * circumference;

  return (
    <div className={cn("relative inline-flex items-center justify-center", className)}>
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          strokeWidth={strokeWidth}
          className="stroke-om-black/5"
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          className={cn("transition-all duration-700 ease-out", strokeToneMap[tone])}
        />
      </svg>
      {children && <div className="absolute inset-0 flex items-center justify-center">{children}</div>}
    </div>
  );
}
