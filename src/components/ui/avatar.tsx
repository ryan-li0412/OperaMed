"use client";

import * as React from "react";
import Image from "next/image";
import { cn, getInitials } from "@/lib/utils";

interface AvatarProps {
  src?: string;
  name: string;
  size?: "xs" | "sm" | "md" | "lg" | "xl" | "2xl";
  status?: "online" | "offline" | "busy" | null;
  className?: string;
  ring?: boolean;
}

const sizeMap = {
  xs: "h-6 w-6 text-[10px]",
  sm: "h-8 w-8 text-xs",
  md: "h-10 w-10 text-sm",
  lg: "h-12 w-12 text-base",
  xl: "h-16 w-16 text-lg",
  "2xl": "h-24 w-24 text-2xl",
};

const dotSizeMap = {
  xs: "h-1.5 w-1.5",
  sm: "h-2 w-2",
  md: "h-2.5 w-2.5",
  lg: "h-3 w-3",
  xl: "h-3.5 w-3.5",
  "2xl": "h-4 w-4",
};

const statusColorMap = {
  online: "bg-om-success",
  offline: "bg-om-stone-400",
  busy: "bg-om-danger",
};

export function Avatar({ src, name, size = "md", status, className, ring }: AvatarProps) {
  const [errored, setErrored] = React.useState(false);
  const showImage = src && !errored;

  return (
    <div className={cn("relative inline-flex shrink-0", className)}>
      <div
        className={cn(
          "relative flex items-center justify-center overflow-hidden rounded-full bg-om-mist font-medium text-om-black",
          sizeMap[size],
          ring && "ring-2 ring-om-yellow ring-offset-2 ring-offset-white"
        )}
      >
        {showImage ? (
          <Image
            src={src}
            alt={name}
            fill
            className="object-cover"
            sizes="96px"
            onError={() => setErrored(true)}
          />
        ) : (
          <span className="font-display">{getInitials(name)}</span>
        )}
      </div>
      {status && (
        <span
          className={cn(
            "absolute bottom-0 right-0 rounded-full ring-2 ring-white",
            dotSizeMap[size],
            statusColorMap[status]
          )}
        />
      )}
    </div>
  );
}

interface AvatarGroupProps {
  children: React.ReactNode;
  max?: number;
  className?: string;
}

export function AvatarGroup({ children, max = 4, className }: AvatarGroupProps) {
  const items = React.Children.toArray(children);
  const visible = items.slice(0, max);
  const remaining = items.length - max;

  return (
    <div className={cn("flex -space-x-2", className)}>
      {visible.map((item, i) => (
        <div key={i} className="ring-2 ring-white rounded-full">
          {item}
        </div>
      ))}
      {remaining > 0 && (
        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-om-black text-om-cream text-xs font-medium ring-2 ring-white">
          +{remaining}
        </div>
      )}
    </div>
  );
}
