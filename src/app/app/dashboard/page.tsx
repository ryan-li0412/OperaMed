import {
  DollarSign,
  Users,
  TrendingUp,
  Target,
  ArrowUpRight,
  Sun,
  MoreHorizontal,
  ChevronRight,
} from "lucide-react";
import { Topbar } from "@/components/layout/topbar";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarGroup } from "@/components/ui/avatar";
import { Progress, CircularProgress } from "@/components/ui/progress";
import { KpiCard } from "@/components/domain/kpi-card";
import { RevenueChart } from "@/components/domain/revenue-chart";
import { NoShowHeatmap } from "@/components/domain/no-show-heatmap";
import { AppointmentItem } from "@/components/domain/appointment-item";
import { Button } from "@/components/ui/button";
import {
  getTodayAppointments,
  patients,
  activityFeed,
  faturamentoSparkline,
  consultasSparkline,
  getPatientById,
} from "@/lib/mock";
import { formatCurrency, formatRelativeDate } from "@/lib/utils";

export default function DashboardPage() {
  const todayAppts = getTodayAppointments()
    .filter((a) => a.type !== "bloqueio")
    .slice(0, 6);
  const pendingReceivables = 2340;
  const recentPatients = patients.slice(0, 5);

  return (
    <>
      <Topbar />
      <div className="p-8 max-w-[1400px] mx-auto space-y-6">
        {/* Welcome band */}
        <div className="flex items-start justify-between gap-4 animate-fade-up">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="inline-flex h-2 w-2 rounded-full bg-om-yellow animate-pulse" />
              <span className="text-micro uppercase tracking-wider text-om-stone-600 font-semibold">
                Terça · 23 abr · 2026
              </span>
            </div>
            <h1 className="font-display font-bold text-display-lg tracking-tight leading-tight">
              Bom dia, Camila.
            </h1>
            <p className="text-body-lg text-om-stone-600 mt-1">
              Você tem <span className="text-om-black font-medium">14 consultas</span> hoje e{" "}
              <span className="text-om-black font-medium">
                {formatCurrency(pendingReceivables)}
              </span>{" "}
              em recebimentos pendentes.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <div className="hidden md:flex items-center gap-2 px-3 py-2 rounded-lg bg-white border border-om-black/[0.06]">
              <Sun className="h-4 w-4 text-om-warning" />
              <span className="text-body-sm text-om-black font-medium">18°C</span>
              <span className="text-body-sm text-om-stone-600">São Paulo</span>
            </div>
            <Button variant="accent" size="md">
              <TrendingUp className="h-4 w-4" />
              Relatório
            </Button>
          </div>
        </div>

        {/* KPI row */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 animate-fade-up">
          <KpiCard
            label="Faturamento"
            value={formatCurrency(47320)}
            trend={{ value: 12, direction: "up", label: "vs mês passado" }}
            sparklineData={faturamentoSparkline}
            icon={<DollarSign className="h-4 w-4" />}
            accent
          />
          <KpiCard
            label="Consultas"
            value="142"
            trend={{ value: 5.2, direction: "up", label: "este mês" }}
            sparklineData={consultasSparkline}
            icon={<Users className="h-4 w-4" />}
          />
          <KpiCard
            label="Ticket médio"
            value={formatCurrency(333)}
            trend={{ value: 2.1, direction: "down", label: "vs mês passado" }}
            sparklineData={[28, 30, 29, 33, 31, 34, 33]}
            icon={<TrendingUp className="h-4 w-4" />}
          />
          <KpiCard
            label="Ocupação"
            value="87%"
            icon={<Target className="h-4 w-4" />}
          >
            <CircularProgress value={87} size={44} strokeWidth={5} tone="accent">
              <span className="text-micro font-bold text-om-black">87%</span>
            </CircularProgress>
          </KpiCard>
        </div>

        {/* Chart + Today appointments */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 animate-fade-up">
          <Card className="lg:col-span-2 overflow-hidden">
            <CardHeader className="flex-row items-start justify-between space-y-0 pb-2">
              <div>
                <CardDescription className="text-micro uppercase tracking-wider">
                  Faturamento · Últimos 30 dias
                </CardDescription>
                <CardTitle className="mt-1 flex items-baseline gap-3">
                  <span className="font-display text-display-md tabular-nums">
                    {formatCurrency(47320)}
                  </span>
                  <span className="text-body-sm text-om-success font-medium inline-flex items-center gap-1">
                    <ArrowUpRight className="h-3.5 w-3.5" />
                    12% vs março
                  </span>
                </CardTitle>
              </div>
              <div className="flex items-center gap-1 bg-om-black/5 rounded-lg p-1">
                {["7d", "30d", "90d", "12m"].map((r, i) => (
                  <button
                    key={r}
                    className={`px-2.5 py-1 rounded-md text-body-sm font-medium transition-all ${
                      i === 1
                        ? "bg-white text-om-black shadow-xs"
                        : "text-om-stone-600 hover:text-om-black"
                    }`}
                  >
                    {r}
                  </button>
                ))}
              </div>
            </CardHeader>
            <CardContent className="pb-4">
              <RevenueChart />
              <div className="flex items-center gap-6 pt-4 border-t border-om-black/[0.06] mt-2">
                <div className="flex items-center gap-2">
                  <div className="h-2.5 w-2.5 rounded-full bg-om-yellow" />
                  <span className="text-body-sm text-om-stone-600">Receitas</span>
                  <span className="text-body-sm font-medium tabular-nums">
                    {formatCurrency(62180)}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="h-2.5 w-2.5 rounded-full bg-om-graphite" />
                  <span className="text-body-sm text-om-stone-600">Despesas</span>
                  <span className="text-body-sm font-medium tabular-nums">
                    {formatCurrency(14859)}
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex-row items-center justify-between space-y-0">
              <div>
                <CardTitle>Próximas consultas</CardTitle>
                <CardDescription>Hoje · 23 abril</CardDescription>
              </div>
              <Button variant="ghost" size="icon-sm">
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </CardHeader>
            <CardContent className="pt-0 space-y-1">
              {todayAppts.map((apt) => (
                <AppointmentItem
                  key={apt.id}
                  appointment={apt}
                  patient={getPatientById(apt.patientId)}
                  compact
                />
              ))}
              <Button variant="ghost" size="sm" className="w-full justify-center mt-2">
                Ver agenda completa
                <ChevronRight className="h-3.5 w-3.5" />
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Secondary widgets */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 animate-fade-up">
          <Card>
            <CardHeader>
              <CardTitle>No-show por horário</CardTitle>
              <CardDescription>Padrão dos últimos 90 dias</CardDescription>
            </CardHeader>
            <CardContent>
              <NoShowHeatmap />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Metas do mês</CardTitle>
              <CardDescription>Abril · 77% concluído</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <div className="flex items-baseline justify-between mb-1.5">
                  <span className="text-body-sm font-medium">Novas consultas</span>
                  <span className="text-body-sm font-mono tabular-nums text-om-stone-600">
                    160 / 200
                  </span>
                </div>
                <Progress value={80} tone="accent" />
              </div>
              <div>
                <div className="flex items-baseline justify-between mb-1.5">
                  <span className="text-body-sm font-medium">Ticket médio</span>
                  <span className="text-body-sm font-mono tabular-nums text-om-stone-600">
                    R$ 333 / R$ 350
                  </span>
                </div>
                <Progress value={95} tone="success" />
              </div>
              <div>
                <div className="flex items-baseline justify-between mb-1.5">
                  <span className="text-body-sm font-medium">Receita</span>
                  <span className="text-body-sm font-mono tabular-nums text-om-stone-600">
                    R$ 47k / R$ 60k
                  </span>
                </div>
                <Progress value={78} tone="dark" />
              </div>
              <div>
                <div className="flex items-baseline justify-between mb-1.5">
                  <span className="text-body-sm font-medium">Taxa de no-show</span>
                  <span className="text-body-sm font-mono tabular-nums text-om-stone-600">
                    6% / &lt;8%
                  </span>
                </div>
                <Progress value={60} tone="warning" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex-row items-start justify-between space-y-0">
              <div>
                <CardTitle>Pacientes recentes</CardTitle>
                <CardDescription>Últimas 24 horas</CardDescription>
              </div>
              <AvatarGroup max={3}>
                {recentPatients.map((p) => (
                  <Avatar key={p.id} src={p.avatar} name={p.name} size="sm" />
                ))}
              </AvatarGroup>
            </CardHeader>
            <CardContent className="space-y-2">
              {recentPatients.map((p) => (
                <div
                  key={p.id}
                  className="flex items-center gap-3 p-2 rounded-lg hover:bg-om-mist/60 transition-colors cursor-pointer"
                >
                  <Avatar src={p.avatar} name={p.name} size="sm" />
                  <div className="flex-1 min-w-0">
                    <div className="text-body-sm font-medium truncate">{p.name}</div>
                    <div className="text-caption text-om-stone-600">
                      {formatRelativeDate(p.lastVisitAt)} · {p.plano}
                    </div>
                  </div>
                  {p.tags.includes("VIP") && <Badge variant="accent">VIP</Badge>}
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Activity feed */}
        <Card className="animate-fade-up">
          <CardHeader>
            <CardTitle>Atividade de hoje</CardTitle>
            <CardDescription>Linha do tempo da clínica</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="relative">
              <div className="absolute left-[15px] top-2 bottom-2 w-px bg-om-black/[0.06]" />
              <div className="space-y-4">
                {activityFeed.map((entry) => (
                  <div key={entry.id} className="flex gap-4 relative">
                    <div
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ring-4 ring-white ${
                        entry.type === "payment"
                          ? "bg-om-yellow"
                          : entry.type === "patient"
                          ? "bg-om-success/20"
                          : entry.type === "appointment"
                          ? "bg-om-info/20"
                          : entry.type === "lead"
                          ? "bg-om-warning/20"
                          : "bg-om-mist"
                      }`}
                    >
                      {entry.actorAvatar ? (
                        <Avatar src={entry.actorAvatar} name={entry.actor} size="xs" />
                      ) : (
                        <span className="text-caption font-bold text-om-black">OM</span>
                      )}
                    </div>
                    <div className="flex-1 pb-1">
                      <div className="flex items-baseline gap-2">
                        <span className="text-body-sm font-medium">{entry.action}</span>
                        <span className="text-caption text-om-stone-600 font-mono">
                          {new Date(entry.timestamp).toLocaleTimeString("pt-BR", {
                            hour: "2-digit",
                            minute: "2-digit",
                          })}
                        </span>
                      </div>
                      <div className="text-body-sm text-om-stone-600">{entry.target}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </>
  );
}
