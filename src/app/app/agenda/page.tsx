"use client";

import * as React from "react";
import { ChevronLeft, ChevronRight, Plus, Filter, Calendar as CalendarIcon } from "lucide-react";
import { Topbar } from "@/components/layout/topbar";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar } from "@/components/ui/avatar";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { appointments, doctors, getPatientById } from "@/lib/mock";
import { cn, formatCurrency } from "@/lib/utils";
import type { Appointment } from "@/lib/mock/types";

const weekDays = [
  { label: "Seg", date: "22", fullDate: "2026-04-20" },
  { label: "Ter", date: "23", fullDate: "2026-04-21" },
  { label: "Qua", date: "24", fullDate: "2026-04-22" },
  { label: "Qui", date: "25", fullDate: "2026-04-23", isToday: true },
  { label: "Sex", date: "26", fullDate: "2026-04-24" },
  { label: "Sáb", date: "27", fullDate: "2026-04-25" },
  { label: "Dom", date: "28", fullDate: "2026-04-26" },
];

const hours = Array.from({ length: 12 }, (_, i) => i + 8); // 08:00 → 19:00

const typeConfig = {
  consulta: { bg: "bg-om-yellow-soft", border: "border-om-yellow-deep/40", dot: "bg-om-yellow-deep" },
  retorno: { bg: "bg-om-info/10", border: "border-om-info/30", dot: "bg-om-info" },
  procedimento: { bg: "bg-om-success/10", border: "border-om-success/30", dot: "bg-om-success" },
  bloqueio: { bg: "bg-om-mist", border: "border-om-stone-400/40", dot: "bg-om-stone-400" },
};

function getAppointmentStyle(apt: Appointment) {
  const start = new Date(apt.start);
  const end = new Date(apt.end);
  const startMinutes = start.getHours() * 60 + start.getMinutes() - 8 * 60;
  const durationMinutes = (end.getTime() - start.getTime()) / 60000;
  const pxPerMin = 60 / 60; // 60px per hour
  return {
    top: `${startMinutes * pxPerMin}px`,
    height: `${durationMinutes * pxPerMin - 2}px`,
  };
}

export default function AgendaPage() {
  const [selectedAppt, setSelectedAppt] = React.useState<Appointment | null>(null);
  const selectedPatient = selectedAppt ? getPatientById(selectedAppt.patientId) : null;

  // Current time indicator — "today" is Thursday (index 3), time 14:00 (for demo)
  const nowMinutes = 14 * 60 - 8 * 60; // 14:00 relative to 8am
  const nowTop = nowMinutes * (60 / 60);

  return (
    <>
      <Topbar
        title="Agenda"
        subtitle="Semana de 20 a 26 de abril"
        actions={
          <>
            <Button variant="outline" size="sm">
              <Filter className="h-3.5 w-3.5" />
              Filtrar
            </Button>
          </>
        }
      />

      <div className="p-6 max-w-[1500px] mx-auto space-y-4">
        {/* Top controls */}
        <div className="flex items-center justify-between gap-4 flex-wrap">
          <div className="flex items-center gap-3">
            <Tabs defaultValue="semana">
              <TabsList>
                <TabsTrigger value="dia">Dia</TabsTrigger>
                <TabsTrigger value="semana">Semana</TabsTrigger>
                <TabsTrigger value="mes">Mês</TabsTrigger>
              </TabsList>
            </Tabs>
            <div className="flex items-center gap-1 bg-white rounded-lg border border-om-black/[0.06] p-1">
              <Button variant="ghost" size="icon-sm">
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <button className="px-3 text-body-sm font-medium">
                20 – 26 abril 2026
              </button>
              <Button variant="ghost" size="icon-sm">
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
            <Button variant="outline" size="sm">
              <CalendarIcon className="h-3.5 w-3.5" />
              Hoje
            </Button>
          </div>
          <Button variant="accent" size="md">
            <Plus className="h-4 w-4" />
            Novo agendamento
          </Button>
        </div>

        {/* Doctor filter + legend */}
        <div className="flex items-center justify-between flex-wrap gap-3">
          <div className="flex items-center gap-2">
            {doctors.map((d) => (
              <button
                key={d.id}
                className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-om-black/[0.06] text-body-sm hover:border-om-black/20 transition-colors"
              >
                <div className="h-2 w-2 rounded-full" style={{ background: d.color }} />
                <span className="font-medium">{d.name.replace("Dra. ", "").replace("Dr. ", "")}</span>
              </button>
            ))}
          </div>
          <div className="flex items-center gap-4">
            {Object.entries(typeConfig).map(([type, cfg]) => (
              <div key={type} className="flex items-center gap-1.5">
                <div className={cn("h-2 w-2 rounded-sm", cfg.dot)} />
                <span className="text-caption text-om-stone-600 capitalize">{type}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Agenda grid */}
        <Card className="overflow-hidden">
          <div className="flex">
            {/* Time column */}
            <div className="w-20 shrink-0 pt-[52px] border-r border-om-black/[0.06] bg-om-mist/30">
              {hours.map((h) => (
                <div key={h} className="h-[60px] px-3 pt-0 text-right">
                  <span className="text-caption text-om-stone-600 font-mono tabular-nums">
                    {String(h).padStart(2, "0")}:00
                  </span>
                </div>
              ))}
            </div>

            {/* Day columns */}
            <div className="flex-1 grid grid-cols-7 relative">
              {weekDays.map((day, dayIdx) => {
                const dayAppts = appointments.filter((a) => a.start.startsWith(day.fullDate));
                return (
                  <div
                    key={day.fullDate}
                    className={cn(
                      "relative border-r border-om-black/[0.06] last:border-r-0",
                      day.isToday && "bg-om-yellow-soft/20"
                    )}
                  >
                    {/* Day header */}
                    <div
                      className={cn(
                        "sticky top-0 z-[5] bg-white border-b border-om-black/[0.06] px-3 py-3 text-center",
                        day.isToday && "bg-om-yellow-soft/50"
                      )}
                    >
                      <div
                        className={cn(
                          "text-micro uppercase tracking-wider font-semibold",
                          day.isToday ? "text-om-black" : "text-om-stone-600"
                        )}
                      >
                        {day.label}
                      </div>
                      <div
                        className={cn(
                          "font-display font-bold text-xl mt-1 inline-flex items-center justify-center w-8 h-8 rounded-full",
                          day.isToday && "bg-om-black text-om-cream"
                        )}
                      >
                        {day.date}
                      </div>
                    </div>

                    {/* Hour grid lines */}
                    <div className="relative" style={{ height: `${hours.length * 60}px` }}>
                      {hours.map((h) => (
                        <div
                          key={h}
                          className="absolute left-0 right-0 border-t border-om-black/[0.04]"
                          style={{ top: `${(h - 8) * 60}px` }}
                        />
                      ))}

                      {/* Now indicator on today */}
                      {day.isToday && (
                        <div
                          className="absolute left-0 right-0 z-10 pointer-events-none"
                          style={{ top: `${nowTop}px` }}
                        >
                          <div className="relative">
                            <div className="absolute -left-1 -top-1 h-2 w-2 rounded-full bg-om-yellow-deep" />
                            <div className="h-[1.5px] bg-om-yellow-deep" />
                          </div>
                        </div>
                      )}

                      {/* Appointments */}
                      {dayAppts.map((apt) => {
                        const patient = getPatientById(apt.patientId);
                        const cfg = typeConfig[apt.type];
                        const style = getAppointmentStyle(apt);
                        return (
                          <button
                            key={apt.id}
                            onClick={() => setSelectedAppt(apt)}
                            className={cn(
                              "absolute left-1 right-1 rounded-md border px-2 py-1.5 text-left transition-all hover:shadow-sm hover:-translate-y-px hover:z-20 overflow-hidden",
                              cfg.bg,
                              cfg.border
                            )}
                            style={style}
                          >
                            <div className="flex items-start gap-1.5 h-full">
                              <div className={cn("h-full w-0.5 rounded-full shrink-0", cfg.dot)} />
                              <div className="flex-1 min-w-0">
                                {apt.type === "bloqueio" ? (
                                  <div className="text-caption text-om-stone-600 font-medium truncate">
                                    {apt.notes || "Bloqueado"}
                                  </div>
                                ) : (
                                  <>
                                    <div className="text-caption font-semibold text-om-black truncate">
                                      {patient?.name.split(" ").slice(0, 2).join(" ")}
                                    </div>
                                    <div className="text-[10px] text-om-stone-600 capitalize truncate">
                                      {apt.type}
                                    </div>
                                  </>
                                )}
                              </div>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </Card>
      </div>

      {/* Appointment detail drawer */}
      {selectedAppt && selectedPatient && (
        <div
          className="fixed inset-0 bg-om-black/20 z-40 animate-fade-up"
          onClick={() => setSelectedAppt(null)}
        >
          <div
            className="absolute right-0 top-0 bottom-0 w-full max-w-md bg-white shadow-lg overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-6 border-b border-om-black/[0.06]">
              <div className="flex items-center justify-between mb-4">
                <Badge variant="accent">{selectedAppt.type}</Badge>
                <button
                  onClick={() => setSelectedAppt(null)}
                  className="text-om-stone-600 hover:text-om-black text-body-sm"
                >
                  Fechar ✕
                </button>
              </div>
              <div className="flex items-center gap-4">
                <Avatar
                  src={selectedPatient.avatar}
                  name={selectedPatient.name}
                  size="xl"
                />
                <div>
                  <h2 className="font-display font-semibold text-heading-lg">
                    {selectedPatient.name}
                  </h2>
                  <p className="text-body-sm text-om-stone-600">
                    {selectedPatient.plano} · {selectedPatient.bloodType}
                  </p>
                </div>
              </div>
            </div>

            <div className="p-6 space-y-4">
              <div>
                <div className="text-micro uppercase tracking-wider text-om-stone-600 font-semibold mb-1">
                  Horário
                </div>
                <div className="text-body font-medium font-mono tabular-nums">
                  {new Date(selectedAppt.start).toLocaleString("pt-BR", {
                    dateStyle: "long",
                    timeStyle: "short",
                  })}
                </div>
                <div className="text-body-sm text-om-stone-600 mt-0.5">
                  {selectedAppt.room}
                </div>
              </div>

              <div>
                <div className="text-micro uppercase tracking-wider text-om-stone-600 font-semibold mb-1">
                  Valor
                </div>
                <div className="font-display font-bold text-display-md tabular-nums">
                  {formatCurrency(selectedAppt.value)}
                </div>
                <Badge
                  variant={selectedAppt.paymentStatus === "pago" ? "success" : "warning"}
                  className="mt-1"
                >
                  {selectedAppt.paymentStatus === "pago" ? "Pago" : "Pendente"}
                </Badge>
              </div>

              {selectedAppt.notes && (
                <div>
                  <div className="text-micro uppercase tracking-wider text-om-stone-600 font-semibold mb-1">
                    Observações
                  </div>
                  <div className="text-body-sm bg-om-mist/60 rounded-lg p-3">
                    {selectedAppt.notes}
                  </div>
                </div>
              )}

              {selectedPatient.allergies.length > 0 && (
                <div className="p-3 rounded-lg bg-om-danger/5 border border-om-danger/20">
                  <div className="text-micro uppercase tracking-wider text-om-danger font-semibold mb-1">
                    ⚠ Alergias
                  </div>
                  <div className="text-body-sm text-om-danger">
                    {selectedPatient.allergies.join(", ")}
                  </div>
                </div>
              )}

              <div className="grid grid-cols-2 gap-2 pt-4">
                <Button variant="primary" className="w-full">Confirmar</Button>
                <Button variant="outline" className="w-full">Remarcar</Button>
                <Button variant="ghost" className="w-full">Ver prontuário</Button>
                <Button variant="ghost" className="w-full text-om-danger">Cancelar</Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
