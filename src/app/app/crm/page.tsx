"use client";

import * as React from "react";
import {
  Plus,
  Filter,
  Instagram,
  Search as GoogleIcon,
  MessageCircle,
  Users as UsersIcon,
  Globe,
  Calendar,
  Clock,
  MoreHorizontal,
  TrendingUp,
} from "lucide-react";
import { Topbar } from "@/components/layout/topbar";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar } from "@/components/ui/avatar";
import { leads, leadStages } from "@/lib/mock";
import type { Lead } from "@/lib/mock/types";
import { formatCurrency, formatRelativeDate } from "@/lib/utils";

const sourceIcon: Record<Lead["source"], React.ReactNode> = {
  instagram: <Instagram className="h-3 w-3" />,
  google: <GoogleIcon className="h-3 w-3" />,
  whatsapp: <MessageCircle className="h-3 w-3" />,
  indicacao: <UsersIcon className="h-3 w-3" />,
  site: <Globe className="h-3 w-3" />,
};

const sourceLabel: Record<Lead["source"], string> = {
  instagram: "Instagram",
  google: "Google",
  whatsapp: "WhatsApp",
  indicacao: "Indicação",
  site: "Site",
};

export default function CrmPage() {
  const stageStats = leadStages.map((stage) => {
    const stageLeads = leads.filter((l) => l.stage === stage.id);
    return {
      ...stage,
      leads: stageLeads,
      count: stageLeads.length,
      value: stageLeads.reduce((sum, l) => sum + l.estimatedValue, 0),
    };
  });

  const totalValue = leads.reduce((sum, l) => sum + l.estimatedValue, 0);
  const convertedValue = leads
    .filter((l) => l.stage === "convertido")
    .reduce((sum, l) => sum + l.estimatedValue, 0);

  return (
    <>
      <Topbar
        title="CRM"
        subtitle={`${leads.length} leads no funil · ${formatCurrency(totalValue)} em potencial`}
        actions={
          <>
            <Button variant="outline" size="sm">
              <Filter className="h-3.5 w-3.5" />
              Filtrar
            </Button>
            <Button variant="accent" size="sm">
              <Plus className="h-3.5 w-3.5" />
              Novo lead
            </Button>
          </>
        }
      />

      <div className="p-6 max-w-[1600px] mx-auto space-y-4">
        {/* Summary bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Card className="p-4">
            <div className="text-micro uppercase tracking-wider text-om-stone-600 font-semibold">
              Pipeline total
            </div>
            <div className="font-display font-bold text-heading-lg tabular-nums mt-1">
              {formatCurrency(totalValue)}
            </div>
            <div className="text-caption text-om-stone-600 mt-0.5">
              {leads.length} leads ativos
            </div>
          </Card>
          <Card className="p-4">
            <div className="text-micro uppercase tracking-wider text-om-stone-600 font-semibold">
              Convertidos · mês
            </div>
            <div className="font-display font-bold text-heading-lg tabular-nums mt-1">
              {formatCurrency(convertedValue)}
            </div>
            <div className="text-caption text-om-success mt-0.5">
              <TrendingUp className="h-3 w-3 inline mr-1" />
              +18% vs março
            </div>
          </Card>
          <Card className="p-4">
            <div className="text-micro uppercase tracking-wider text-om-stone-600 font-semibold">
              Taxa de conversão
            </div>
            <div className="font-display font-bold text-heading-lg tabular-nums mt-1">32%</div>
            <div className="text-caption text-om-stone-600 mt-0.5">últimos 30 dias</div>
          </Card>
          <Card className="p-4">
            <div className="text-micro uppercase tracking-wider text-om-stone-600 font-semibold">
              Tempo médio
            </div>
            <div className="font-display font-bold text-heading-lg tabular-nums mt-1">4.2 dias</div>
            <div className="text-caption text-om-stone-600 mt-0.5">lead → agendamento</div>
          </Card>
        </div>

        {/* Kanban */}
        <div className="flex gap-4 overflow-x-auto pb-4 no-scrollbar">
          {stageStats.map((stage) => (
            <div key={stage.id} className="min-w-[300px] w-[300px] flex-shrink-0">
              <Card className="bg-om-mist/40 border-0 h-full flex flex-col">
                {/* Column header */}
                <div className="p-4 border-b border-om-black/[0.06]">
                  <div className="flex items-center justify-between mb-1">
                    <div className="flex items-center gap-2">
                      <div className="font-display font-semibold text-heading-md">
                        {stage.label}
                      </div>
                      <Badge variant="dark">{stage.count}</Badge>
                    </div>
                    <Button variant="ghost" size="icon-sm">
                      <Plus className="h-3.5 w-3.5" />
                    </Button>
                  </div>
                  <div className="text-caption text-om-stone-600 font-mono tabular-nums">
                    {formatCurrency(stage.value)} · potencial
                  </div>
                </div>

                {/* Cards */}
                <CardContent className="p-3 space-y-2 flex-1 overflow-y-auto">
                  {stage.leads.length === 0 ? (
                    <div className="p-6 text-center text-caption text-om-stone-600">
                      Vazio. Arraste ou adicione.
                    </div>
                  ) : (
                    stage.leads.map((lead) => (
                      <div
                        key={lead.id}
                        className="group bg-white rounded-lg p-3 border border-om-black/[0.06] hover:shadow-md hover:-translate-y-0.5 transition-all cursor-grab active:cursor-grabbing"
                      >
                        <div className="flex items-start justify-between gap-2 mb-2">
                          <div className="flex items-center gap-2 min-w-0">
                            <Avatar src={lead.avatar} name={lead.name} size="sm" />
                            <div className="min-w-0">
                              <div className="text-body-sm font-medium truncate">
                                {lead.name}
                              </div>
                              <div className="flex items-center gap-1 text-caption text-om-stone-600">
                                {sourceIcon[lead.source]}
                                {sourceLabel[lead.source]}
                              </div>
                            </div>
                          </div>
                          <button className="opacity-0 group-hover:opacity-100 text-om-stone-600 hover:text-om-black transition-opacity">
                            <MoreHorizontal className="h-3.5 w-3.5" />
                          </button>
                        </div>

                        {lead.tags.length > 0 && (
                          <div className="flex flex-wrap gap-1 mb-2">
                            {lead.tags.slice(0, 2).map((tag) => (
                              <Badge key={tag} variant="accentSoft" className="text-[9px] px-1.5">
                                {tag}
                              </Badge>
                            ))}
                          </div>
                        )}

                        <div className="flex items-center justify-between pt-2 border-t border-om-black/[0.04]">
                          <div className="flex items-center gap-1 text-caption text-om-stone-600">
                            <Clock className="h-3 w-3" />
                            {formatRelativeDate(lead.lastContactAt)}
                          </div>
                          <div className="font-mono text-body-sm font-medium tabular-nums">
                            {formatCurrency(lead.estimatedValue)}
                          </div>
                        </div>

                        {lead.nextActionNote && (
                          <div className="mt-2 p-2 rounded bg-om-yellow-soft/50 text-caption text-om-black">
                            <div className="flex items-start gap-1.5">
                              <Calendar className="h-3 w-3 mt-0.5 shrink-0" />
                              <div className="min-w-0">
                                <div className="font-medium truncate">{lead.nextActionNote}</div>
                                {lead.nextActionAt && (
                                  <div className="text-om-stone-600 font-mono">
                                    {new Date(lead.nextActionAt).toLocaleDateString("pt-BR", {
                                      day: "2-digit",
                                      month: "short",
                                    })}
                                  </div>
                                )}
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    ))
                  )}
                </CardContent>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
