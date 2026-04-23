import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-md px-2 py-0.5 text-micro uppercase tracking-wider font-semibold",
  {
    variants: {
      variant: {
        default: "bg-om-black/5 text-om-black",
        accent: "bg-om-yellow text-om-black",
        accentSoft: "bg-om-yellow-soft text-om-black",
        success: "bg-[#EEF4F0] text-om-success",
        warning: "bg-[#F8F1E2] text-om-warning",
        danger: "bg-[#F5E5E3] text-om-danger",
        info: "bg-[#E8EEF2] text-om-info",
        outline: "border border-om-black/10 text-om-black",
        dark: "bg-om-black text-om-cream",
      },
    },
    defaultVariants: { variant: "default" },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant, className }))} {...props} />;
}
