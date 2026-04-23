"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Calendar,
  Users,
  Target,
  Wallet,
  Settings,
  HelpCircle,
  Sparkles,
  ChevronLeft,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Avatar } from "@/components/ui/avatar";

const nav = [
  { label: "Dashboard", href: "/app/dashboard", icon: LayoutDashboard },
  { label: "Agenda", href: "/app/agenda", icon: Calendar },
  { label: "Pacientes", href: "/app/pacientes", icon: Users },
  { label: "CRM", href: "/app/crm", icon: Target },
  { label: "Financeiro", href: "/app/financeiro", icon: Wallet },
];

const footerNav = [
  { label: "Configurações", href: "/app/configuracoes", icon: Settings },
  { label: "Ajuda", href: "/app/ajuda", icon: HelpCircle },
];

export function Sidebar() {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = React.useState(false);

  return (
    <aside
      className={cn(
        "sticky top-0 h-screen bg-om-black text-om-cream flex flex-col transition-all duration-300 ease-out z-20",
        collapsed ? "w-[72px]" : "w-[248px]"
      )}
    >
      {/* Logo */}
      <div
        className={cn(
          "flex items-center gap-3 p-5 border-b border-white/[0.08]",
          collapsed && "justify-center"
        )}
      >
        <div className="relative flex h-9 w-9 items-center justify-center rounded-lg bg-om-yellow shrink-0">
          <span className="font-display font-bold text-om-black text-lg">O</span>
          <span className="absolute -top-0.5 -right-0.5 h-2 w-2 rounded-full bg-om-success ring-2 ring-om-black" />
        </div>
        {!collapsed && (
          <div className="flex flex-col">
            <span className="font-display font-bold text-heading-md leading-none">
              OperaMed
            </span>
            <span className="text-micro uppercase tracking-wider text-white/50 mt-1">
              Premium Health
            </span>
          </div>
        )}
      </div>

      {/* Clinic switcher */}
      {!collapsed && (
        <div className="mx-3 mt-4 mb-2 px-3 py-2.5 rounded-lg bg-white/[0.04] border border-white/[0.06]">
          <div className="text-micro uppercase tracking-wider text-white/50">Clínica</div>
          <div className="text-body-sm font-medium mt-0.5 truncate">Clínica Aurora</div>
        </div>
      )}

      {/* Main nav */}
      <nav className="flex-1 px-3 py-3 space-y-0.5 overflow-y-auto no-scrollbar">
        {nav.map((item) => {
          const active = pathname?.startsWith(item.href);
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "relative flex items-center gap-3 rounded-lg px-3 py-2.5 text-body-sm font-medium transition-all",
                active
                  ? "bg-white/[0.08] text-white"
                  : "text-white/60 hover:text-white hover:bg-white/[0.04]",
                collapsed && "justify-center"
              )}
            >
              {active && (
                <span className="absolute left-0 top-1/2 -translate-y-1/2 h-5 w-0.5 bg-om-yellow rounded-r-full" />
              )}
              <Icon className="h-[18px] w-[18px] shrink-0" strokeWidth={active ? 2.25 : 1.75} />
              {!collapsed && <span>{item.label}</span>}
            </Link>
          );
        })}
      </nav>

      {/* Upgrade card */}
      {!collapsed && (
        <div className="mx-3 mb-3 p-4 rounded-xl bg-gradient-to-br from-om-yellow to-om-yellow-deep text-om-black">
          <div className="flex items-center gap-1.5 mb-1.5">
            <Sparkles className="h-3.5 w-3.5" />
            <span className="text-micro uppercase tracking-wider font-semibold">Pro</span>
          </div>
          <div className="text-body-sm font-medium leading-snug mb-3">
            Desbloqueie prontuário, telemedicina e mais.
          </div>
          <button className="w-full text-body-sm font-medium bg-om-black text-om-yellow rounded-md py-1.5 hover:bg-om-ink transition-colors">
            Upgrade
          </button>
        </div>
      )}

      {/* Footer nav */}
      <div className="px-3 pb-3 space-y-0.5 border-t border-white/[0.08] pt-3">
        {footerNav.map((item) => {
          const active = pathname?.startsWith(item.href);
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2 text-body-sm transition-all",
                active ? "bg-white/[0.08] text-white" : "text-white/60 hover:text-white",
                collapsed && "justify-center"
              )}
            >
              <Icon className="h-[18px] w-[18px]" strokeWidth={1.75} />
              {!collapsed && <span>{item.label}</span>}
            </Link>
          );
        })}
      </div>

      {/* User + collapse */}
      <div
        className={cn(
          "flex items-center gap-3 p-3 border-t border-white/[0.08]",
          collapsed && "justify-center flex-col"
        )}
      >
        <Avatar
          src="https://i.pravatar.cc/100?img=47"
          name="Camila Ferreira"
          size="sm"
          status="online"
        />
        {!collapsed && (
          <div className="flex-1 min-w-0">
            <div className="text-body-sm font-medium truncate">Dra. Camila</div>
            <div className="text-caption text-white/50 truncate">Cardiologista</div>
          </div>
        )}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="p-1.5 rounded-md hover:bg-white/[0.08] transition-colors"
        >
          <ChevronLeft
            className={cn("h-4 w-4 transition-transform", collapsed && "rotate-180")}
          />
        </button>
      </div>
    </aside>
  );
}
