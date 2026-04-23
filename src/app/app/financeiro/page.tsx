import {
  ArrowUpRight,
  ArrowDownRight,
  Clock,
  AlertCircle,
  Download,
  Plus,
  TrendingUp,
  Wallet,
} from "lucide-react";
import { Topbar } from "@/components/layout/topbar";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Sparkline } from "@/components/ui/sparkline";
import { CashflowChart } from "@/components/domain/cashflow-chart";
import { financialEntries, categoryBreakdown } from "@/lib/mock";
import { formatCurrency } from "@/lib/utils";

export default function FinancialPage() {
  const receivables = financialEntries.filter((f) => f.type === "receita" && f.status !== "pago");
  const payables = financialEntries.filter((f) => f.type === "despesa" && f.status !== "pago");

  return (
    <>
      <Topbar
        title="Financeiro"
        subtitle="Abril 2026"
        actions={
          <>
            <Button variant="outline" size="sm">
              <Download className="h-3.5 w-3.5" />
              Exportar CSV
            </Button>
            <Button variant="accent" size="sm">
              <Plus className="h-3.5 w-3.5" />
              Novo lançamento
            </Button>
          </>
        }
      />

      <div className="p-8 max-w-[1400px] mx-auto space-y-6">
        {/* Hero balance card */}
        <Card className="overflow-hidden bg-om-black text-om-cream border-om-black grain-overlay relative">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_90%_20%,rgba(245,230,99,0.15),transparent_60%)] pointer-events-none" />
          <CardContent className="p-8 relative">
            <div className="flex items-start justify-between flex-wrap gap-6">
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <Wallet className="h-4 w-4 text-om-yellow" />
                  <span className="text-micro uppercase tracking-wider text-om-yellow font-semibold">
                    Saldo do mês · Abril 2026
                  </span>
                </div>
                <div className="font-display font-bold text-display-xl tabular-nums leading-none">
                  {formatCurrency(47320.5)}
                </div>
                <div className="flex items-center gap-3 mt-3">
                  <Badge variant="accent">
                    <ArrowUpRight className="h-3 w-3" />
                    12%
                  </Badge>
                  <span className="text-body-sm text-om-cream/70">
                    vs. {formatCurrency(42250)} em março
                  </span>
                </div>
              </div>
              <div className="flex gap-6">
                <div className="min-w-[160px]">
                  <div className="text-micro uppercase tracking-wider text-om-cream/50 font-semibold">
                    Receitas
                  </div>
                  <div className="font-display font-bold text-heading-lg tabular-nums text-om-cream mt-1">
                    {formatCurrency(62180)}
                  </div>
                  <Sparkline
                    data={[38, 42, 45, 48, 52, 58, 62, 65, 68, 72, 75, 78]}
                    color="#F5E663"
                    fill="rgba(245,230,99,0.15)"
                    width={160}
                    height={36}
                    className="mt-1"
                  />
                </div>
                <div className="min-w-[160px]">
                  <div className="text-micro uppercase tracking-wider text-om-cream/50 font-semibold">
                    Despesas
                  </div>
                  <div className="font-display font-bold text-heading-lg tabular-nums text-om-cream mt-1">
                    {formatCurrency(14859)}
                  </div>
                  <Sparkline
                    data={[12, 15, 13, 11, 14, 15, 13, 16, 14, 12, 15, 14]}
                    color="#FAFAF7"
                    fill="rgba(250,250,247,0.1)"
                    width={160}
                    height={36}
                    className="mt-1"
                  />
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Sub metrics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Card className="p-5">
            <div className="flex items-center justify-between mb-2">
              <span className="text-micro uppercase tracking-wider text-om-stone-600 font-semibold">
                A receber
              </span>
              <Clock className="h-4 w-4 text-om-warning" />
            </div>
            <div className="font-display font-bold text-heading-lg tabular-nums">
              {formatCurrency(
                receivables.reduce((s, f) => s + f.amount, 0)
              )}
            </div>
            <div className="text-caption text-om-stone-600 mt-0.5">
              {receivables.length} lançamentos
            </div>
          </Card>
          <Card className="p-5">
            <div className="flex items-center justify-between mb-2">
              <span className="text-micro uppercase tracking-wider text-om-stone-600 font-semibold">
                A pagar
              </span>
              <Clock className="h-4 w-4 text-om-stone-600" />
            </div>
            <div className="font-display font-bold text-heading-lg tabular-nums">
              {formatCurrency(payables.reduce((s, f) => s + f.amount, 0))}
            </div>
            <div className="text-caption text-om-stone-600 mt-0.5">
              {payables.length} lançamentos
            </div>
          </Card>
          <Card className="p-5">
            <div className="flex items-center justify-between mb-2">
              <span className="text-micro uppercase tracking-wider text-om-stone-600 font-semibold">
                Atrasado
              </span>
              <AlertCircle className="h-4 w-4 text-om-danger" />
            </div>
            <div className="font-display font-bold text-heading-lg tabular-nums text-om-danger">
              {formatCurrency(1200)}
            </div>
            <div className="text-caption text-om-stone-600 mt-0.5">1 repasse</div>
          </Card>
          <Card className="p-5">
            <div className="flex items-center justify-between mb-2">
              <span className="text-micro uppercase tracking-wider text-om-stone-600 font-semibold">
                Margem
              </span>
              <TrendingUp className="h-4 w-4 text-om-success" />
            </div>
            <div className="font-display font-bold text-heading-lg tabular-nums">76%</div>
            <Progress value={76} tone="success" size="sm" className="mt-2" />
          </Card>
        </div>

        {/* Cashflow chart */}
        <Card>
          <CardHeader>
            <CardTitle>Fluxo de caixa · 30 dias</CardTitle>
            <CardDescription>Receitas e despesas diárias</CardDescription>
          </CardHeader>
          <CardContent>
            <CashflowChart />
          </CardContent>
        </Card>

        {/* Receivables + Payables */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader className="flex-row items-center justify-between space-y-0">
              <div>
                <CardTitle>A receber · próximos 7 dias</CardTitle>
                <CardDescription>{receivables.length} lançamentos</CardDescription>
              </div>
              <ArrowDownRight className="h-4 w-4 text-om-success" />
            </CardHeader>
            <CardContent className="space-y-1">
              {receivables.map((r) => (
                <div
                  key={r.id}
                  className="flex items-center justify-between p-3 rounded-lg hover:bg-om-mist/60 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div className="font-mono text-caption text-om-stone-600 tabular-nums w-14">
                      {new Date(r.date).toLocaleDateString("pt-BR", {
                        day: "2-digit",
                        month: "short",
                      })}
                    </div>
                    <div>
                      <div className="text-body-sm font-medium">{r.description}</div>
                      <div className="text-caption text-om-stone-600">
                        {r.category} · {r.paymentMethod.toUpperCase()}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Badge variant={r.status === "atrasado" ? "danger" : "warning"}>
                      {r.status === "atrasado" ? "Atrasado" : "Pendente"}
                    </Badge>
                    <div className="font-mono font-medium tabular-nums text-om-success">
                      {formatCurrency(r.amount)}
                    </div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex-row items-center justify-between space-y-0">
              <div>
                <CardTitle>A pagar · próximos 7 dias</CardTitle>
                <CardDescription>{payables.length} lançamentos</CardDescription>
              </div>
              <ArrowUpRight className="h-4 w-4 text-om-stone-600" />
            </CardHeader>
            <CardContent className="space-y-1">
              {payables.map((p) => (
                <div
                  key={p.id}
                  className="flex items-center justify-between p-3 rounded-lg hover:bg-om-mist/60 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div className="font-mono text-caption text-om-stone-600 tabular-nums w-14">
                      {new Date(p.date).toLocaleDateString("pt-BR", {
                        day: "2-digit",
                        month: "short",
                      })}
                    </div>
                    <div>
                      <div className="text-body-sm font-medium">{p.description}</div>
                      <div className="text-caption text-om-stone-600">
                        {p.category} · {p.paymentMethod.toUpperCase()}
                      </div>
                    </div>
                  </div>
                  <div className="font-mono font-medium tabular-nums">
                    −{formatCurrency(p.amount)}
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Category breakdown */}
        <Card>
          <CardHeader>
            <CardTitle>Receitas por categoria</CardTitle>
            <CardDescription>Abril 2026</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {categoryBreakdown.map((cat) => (
              <div key={cat.name}>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-body-sm font-medium">{cat.name}</span>
                  <div className="flex items-center gap-3">
                    <span className="text-body-sm text-om-stone-600 font-mono tabular-nums">
                      {cat.pct}%
                    </span>
                    <span className="text-body-sm font-medium font-mono tabular-nums w-24 text-right">
                      {formatCurrency(cat.value)}
                    </span>
                  </div>
                </div>
                <Progress value={cat.pct} tone="accent" />
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </>
  );
}
