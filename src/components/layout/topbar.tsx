"use client";

import * as React from "react";
import { Search, Bell, Moon, Command, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface TopbarProps {
  title?: string;
  subtitle?: string;
  actions?: React.ReactNode;
}

export function Topbar({ title, subtitle, actions }: TopbarProps) {
  return (
    <header className="sticky top-0 z-10 bg-om-cream/80 backdrop-blur-lg border-b border-om-black/[0.06]">
      <div className="flex items-center justify-between gap-4 px-8 h-16">
        {/* Left: title */}
        <div className="flex items-center gap-4 min-w-0">
          {title && (
            <div className="min-w-0">
              <h1 className="font-display font-semibold text-heading-lg tracking-tight truncate">
                {title}
              </h1>
              {subtitle && <p className="text-body-sm text-om-stone-600 truncate">{subtitle}</p>}
            </div>
          )}
        </div>

        {/* Center: search */}
        <div className="flex-1 max-w-md">
          <button className="group flex items-center gap-2.5 w-full h-10 px-3 rounded-lg bg-white border border-om-black/[0.08] text-body-sm text-om-stone-600 hover:border-om-black/20 transition-colors">
            <Search className="h-4 w-4" />
            <span className="flex-1 text-left">Buscar paciente, consulta...</span>
            <kbd className="hidden sm:inline-flex items-center gap-1 text-micro text-om-stone-600 bg-om-black/5 px-1.5 py-0.5 rounded">
              <Command className="h-3 w-3" />K
            </kbd>
          </button>
        </div>

        {/* Right: actions */}
        <div className="flex items-center gap-2">
          {actions}
          <Button variant="ghost" size="icon-sm" aria-label="Dark mode">
            <Moon className="h-4 w-4" />
          </Button>
          <button
            className="relative p-2 rounded-md hover:bg-om-black/5 transition-colors"
            aria-label="Notificações"
          >
            <Bell className="h-4 w-4" />
            <Badge
              variant="accent"
              className="absolute -top-1 -right-1 h-4 w-4 min-w-0 p-0 flex items-center justify-center text-[10px]"
            >
              3
            </Badge>
          </button>
          <div className="h-6 w-px bg-om-black/10 mx-1" />
          <Button variant="primary" size="sm">
            <Plus className="h-3.5 w-3.5" />
            Novo
          </Button>
        </div>
      </div>
    </header>
  );
}
