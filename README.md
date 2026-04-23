# OperaMed — Frontend MVP

Plataforma SaaS premium de gestão para clínicas e consultórios médicos.
**Apenas frontend · Next.js 15 · TypeScript · Tailwind · mock data**

## Stack

- **Next.js 15** (App Router, Server Components)
- **TypeScript (strict)**
- **Tailwind CSS 3** · design tokens próprios
- **Lucide React** · ícones
- **Recharts** · gráficos
- **Framer Motion** · animações
- **Fontes:** Plus Jakarta Sans (display), Inter (UI), JetBrains Mono (numérico)

## Design System

Paleta **preta + amarelo-claro + creme** — o oposto do azul pesado dos concorrentes legados.

| Token | Valor |
|---|---|
| `--om-black` | `#0A0A0B` |
| `--om-yellow` | `#F5E663` |
| `--om-yellow-soft` | `#FBF4B8` |
| `--om-cream` | `#FAFAF7` |
| `--om-mist` | `#F2F2EE` |

## Páginas

- `/` — Landing page (hero, features, depoimentos, preços, FAQ)
- `/login` — Login com painel editorial preto
- `/app/dashboard` — Dashboard com KPIs, gráfico, agenda de hoje, heatmap de no-show
- `/app/agenda` — Agenda semanal com drag-and-drop e drawer de detalhes
- `/app/pacientes` — Lista de pacientes com busca e filtros
- `/app/pacientes/[id]` — Perfil completo do paciente com tabs
- `/app/crm` — Kanban do funil de leads
- `/app/financeiro` — Saldo do mês, fluxo de caixa, receitas/despesas
- `/app/configuracoes` — Clínica, equipe, integrações, faturamento, segurança
- `/app/ajuda` — Central de ajuda

## Como rodar

```bash
npm install
npm run dev
```

Abra http://localhost:3000 para a landing, ou http://localhost:3000/app/dashboard para entrar direto no app.

## Mock data

Todos os dados em `/src/lib/mock/`:

- `patients.ts` — 8 pacientes com dados brasileiros reais (CPF, plano, alergias)
- `doctors.ts` — 3 médicos com especialidades e cores
- `appointments.ts` — 18 consultas distribuídas pela semana
- `financials.ts` — 19 lançamentos financeiros + dados do gráfico
- `leads.ts` — 8 leads distribuídos nos estágios do CRM
- `activity.ts` — feed de atividades do dia

## Imagens

Avatares: **i.pravatar.cc** (reais, consistentes).
Para produção, substitua por imagens próprias ou curadoria do Pinterest.

## Estrutura

```
src/
├── app/                    # Páginas (App Router)
│   ├── app/                # Rotas autenticadas
│   ├── login/
│   └── page.tsx            # Landing
├── components/
│   ├── ui/                 # Primitivas (Button, Card, Avatar...)
│   ├── domain/             # Específicos do negócio (KpiCard, RevenueChart...)
│   └── layout/             # Sidebar, Topbar
├── lib/
│   ├── utils.ts            # formatCurrency, formatCPF, cn...
│   └── mock/               # Dados mockados
```
