import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg font-medium transition-all duration-180 ease-out disabled:pointer-events-none disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-om-yellow-deep focus-visible:ring-offset-2 focus-visible:ring-offset-om-cream",
  {
    variants: {
      variant: {
        primary: "bg-om-blue text-white hover:bg-om-blue-deep active:scale-[0.98]",
        accent: "bg-om-blue text-white hover:bg-om-blue-deep active:scale-[0.98]",
        dark: "bg-om-black text-white hover:bg-om-ink active:scale-[0.98]",
        outline:
          "border border-om-black/10 bg-transparent text-om-black hover:bg-om-blue/5 hover:border-om-blue/30",
        ghost: "bg-transparent text-om-black hover:bg-om-black/5",
        destructive: "bg-om-danger text-white hover:bg-om-danger/90",
        inverse:
          "bg-om-cream text-om-black hover:bg-white border border-om-black/10",
      },
      size: {
        sm: "h-8 px-3 text-body-sm",
        md: "h-10 px-4 text-body",
        lg: "h-12 px-6 text-body-lg",
        icon: "h-10 w-10",
        "icon-sm": "h-8 w-8",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => (
    <button ref={ref} className={cn(buttonVariants({ variant, size, className }))} {...props} />
  )
);
Button.displayName = "Button";
