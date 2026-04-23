import * as React from "react";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { Sparkline } from "@/components/ui/sparkline";
import { cn } from "@/lib/utils";

interface KpiCardProps {
  label: string;
  value: string;
  trend?: {
    value: number;
    direction: "up" | "down" | "neutral";
    label?: string;
  };
  sparklineData?: number[];
  icon?: React.ReactNode;
  accent?: boolean;
  className?: string;
  children?: React.ReactNode;
}

export function KpiCard({
  label,
  value,
  trend,
  sparklineData,
  icon,
  accent,
  className,
  children,
}: KpiCardProps) {
  const trendPositive = trend?.direction === "up";
  const trendNegative = trend?.direction === "down";

  return (
    <div
      className={cn(
        "group relative overflow-hidden rounded-xl p-6 transition-all duration-200 ease-out hover:-translate-y-0.5 hover:shadow-md",
        accent
          ? "bg-om-black text-om-cream border border-om-black"
          : "bg-white border border-om-black/[0.06] shadow-xs",
        className
      )}
    >
      <div className="flex items-start justify-between">
        <div>
          <div
            className={cn(
              "text-micro uppercase tracking-wider font-semibold mb-2",
              accent ? "text-om-yellow" : "text-om-stone-600"
            )}
          >
            {label}
          </div>
          <div className="font-display font-semibold text-3xl tracking-tight tabular-nums">
            {value}
          </div>
        </div>
        {icon && (
          <div
            className={cn(
              "flex h-10 w-10 items-center justify-center rounded-lg",
              accent ? "bg-om-yellow text-om-black" : "bg-om-yellow-soft text-om-black"
            )}
          >
            {icon}
          </div>
        )}
      </div>

      <div className="mt-4 flex items-end justify-between">
        {trend && (
          <div
            className={cn(
              "inline-flex items-center gap-1 text-body-sm font-medium",
              trendPositive && (accent ? "text-om-yellow" : "text-om-success"),
              trendNegative && "text-om-danger",
              !trendPositive && !trendNegative && "text-om-stone-600"
            )}
          >
            {trendPositive && <ArrowUpRight className="h-3.5 w-3.5" />}
            {trendNegative && <ArrowDownRight className="h-3.5 w-3.5" />}
            <span className="tabular-nums">{Math.abs(trend.value).toFixed(1)}%</span>
            {trend.label && (
              <span className={cn("text-om-stone-600", accent && "text-om-cream/60")}>
                {trend.label}
              </span>
            )}
          </div>
        )}
        {sparklineData && (
          <Sparkline
            data={sparklineData}
            width={80}
            height={30}
            color={accent ? "#F5E663" : "#0A0A0B"}
            fill={accent ? "rgba(245,230,99,0.15)" : "rgba(245,230,99,0.3)"}
          />
        )}
        {children}
      </div>
    </div>
  );
}
