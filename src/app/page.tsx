import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Check,
  Sparkles,
  Shield,
  Zap,
  Heart,
  Calendar,
  TrendingUp,
  Users,
  Wallet,
  Star,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Avatar } from "@/components/ui/avatar";

const features = [
  {
    icon: Calendar,
    title: "Agenda inteligente",
    description:
      "Drag-and-drop fluido, sugestões automáticas, lembretes por SMS e WhatsApp. Sua agenda, mas dez anos mais inteligente.",
  },
  {
    icon: TrendingUp,
    title: "Dashboard vivo",
    description:
      "Faturamento, consultas, ticket médio, no-show, ocupação. Tudo em um só lugar, carregando em menos de 1 segundo.",
  },
  {
    icon: Users,
    title: "Gestão de pacientes",
    description:
      "Prontuário, histórico, medicações, alergias. Busca instantânea em mil pacientes com uma tecla de atalho.",
  },
  {
    icon: Heart,
    title: "CRM médico",
    description:
      "Do primeiro DM no Instagram até a consulta convertida. Funil visual, previsão de conversão, sem planilhas.",
  },
  {
    icon: Wallet,
    title: "Financeiro visual",
    description:
      "Fluxo de caixa como deveria ser: receitas, despesas, repasses de convênio, tudo em tempo real e exportável.",
  },
  {
    icon: Shield,
    title: "LGPD nativo",
    description:
      "Isolamento por clínica, criptografia, audit log, consentimentos. Conformidade desde a primeira linha de código.",
  },
];

const testimonials = [
  {
    name: "Dra. Ana Paula Santos",
    role: "Cardiologista · Clínica Vida",
    avatar: "https://i.pravatar.cc/200?img=45",
    quote:
      "Em três semanas migramos tudo. A secretária aprendeu sozinha. A parte financeira finalmente faz sentido.",
  },
  {
    name: "Dr. Rafael Menezes",
    role: "Clínico Geral · Solo",
    avatar: "https://i.pravatar.cc/200?img=12",
    quote:
      "O melhor sistema que já usei. E eu usei quatro antes. A agenda é mágica, simplesmente.",
  },
  {
    name: "Dra. Camila Ferreira",
    role: "Endocrinologia · Instituto Corpus",
    avatar: "https://i.pravatar.cc/200?img=47",
    quote:
      "Não parece software médico, parece Notion. Meus pacientes comentam sobre os lembretes. Isso já diz tudo.",
  },
];

const pricing = [
  {
    name: "Solo",
    price: "R$ 149",
    period: "/mês por médico",
    description: "Para consultórios individuais",
    features: [
      "Agenda inteligente",
      "Até 500 pacientes",
      "Financeiro básico",
      "Lembretes por SMS",
      "Suporte por e-mail",
    ],
    cta: "Começar agora",
    featured: false,
  },
  {
    name: "Clínica",
    price: "R$ 349",
    period: "/mês · até 5 médicos",
    description: "Para clínicas em crescimento",
    features: [
      "Tudo do plano Solo",
      "Pacientes ilimitados",
      "CRM completo",
      "Financeiro avançado + DRE",
      "WhatsApp integrado",
      "Suporte prioritário",
    ],
    cta: "Teste 14 dias grátis",
    featured: true,
  },
  {
    name: "Rede",
    price: "Sob consulta",
    period: "personalizado",
    description: "Para redes e grupos médicos",
    features: [
      "Tudo do plano Clínica",
      "Múltiplas unidades",
      "API & integrações",
      "Onboarding dedicado",
      "SLA corporativo",
      "Customizações",
    ],
    cta: "Falar com vendas",
    featured: false,
  },
];

const faqs = [
  {
    q: "Quanto tempo leva para migrar do meu sistema atual?",
    a: "Em média 1 a 3 semanas, dependendo do volume de pacientes. Nossa equipe cuida de toda a importação.",
  },
  {
    q: "O OperaMed está em conformidade com a LGPD?",
    a: "Sim, desde o primeiro dia. Criptografia em trânsito e em repouso, isolamento por clínica, audit log completo.",
  },
  {
    q: "Posso usar no iPad durante a consulta?",
    a: "Sim. Toda a interface é responsiva. Muitos médicos atendem com iPad na mesa, usando OperaMed no navegador.",
  },
  {
    q: "E a integração com convênios?",
    a: "Lançamos via XML TISS com as principais operadoras no primeiro semestre. Enquanto isso, o controle é manual e muito visual.",
  },
  {
    q: "Tem prontuário eletrônico?",
    a: "Prontuário básico está incluído. Evolução detalhada, anamnese estruturada e prescrição digital chegam no Q3.",
  },
  {
    q: "Posso cancelar a qualquer momento?",
    a: "Sim. Sem fidelidade. Cancelou, exportou seus dados, ficou livre. Como deveria ser.",
  },
];

const clinicLogos = [
  "Clínica Vida",
  "Instituto Corpus",
  "Saúde Norte",
  "Aurora Medical",
  "CardioCare",
  "Clínica Viver",
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-om-cream">
      {/* Navbar */}
      <nav className="sticky top-0 z-40 bg-om-cream/80 backdrop-blur-lg border-b border-om-black/[0.06]">
        <div className="max-w-[1200px] mx-auto flex items-center justify-between px-6 h-16">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="relative flex h-9 w-9 items-center justify-center rounded-lg bg-om-black">
              <span className="font-display font-bold text-om-yellow text-lg">O</span>
            </div>
            <span className="font-display font-bold text-heading-md">OperaMed</span>
          </Link>

          <div className="hidden md:flex items-center gap-8 text-body-sm">
            <Link href="#features" className="hover:text-om-black text-om-stone-600 transition-colors">
              Produto
            </Link>
            <Link href="#precos" className="hover:text-om-black text-om-stone-600 transition-colors">
              Preços
            </Link>
            <Link href="#depoimentos" className="hover:text-om-black text-om-stone-600 transition-colors">
              Depoimentos
            </Link>
            <Link href="#faq" className="hover:text-om-black text-om-stone-600 transition-colors">
              FAQ
            </Link>
          </div>

          <div className="flex items-center gap-2">
            <Link href="/login">
              <Button variant="ghost" size="sm">Entrar</Button>
            </Link>
            <Link href="/app/dashboard">
              <Button variant="primary" size="sm">
                Agendar demo
                <ArrowRight className="h-3.5 w-3.5" />
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-hero text-om-cream">
        <div className="absolute inset-0 grain-overlay opacity-40" />
        <div className="max-w-[1200px] mx-auto px-6 pt-20 pb-32 relative">
          <div className="grid lg:grid-cols-[1.1fr_1fr] gap-12 items-center">
            <div>
              <Badge variant="accent" className="mb-6 px-3 py-1">
                <Sparkles className="h-3 w-3" />
                Novo · MVP em teste fechado
              </Badge>
              <h1 className="font-display font-bold text-[56px] leading-[1.05] tracking-[-0.02em]">
                Gestão médica que respeita o seu tempo.
              </h1>
              <p className="text-body-lg text-om-cream/70 mt-6 max-w-lg leading-relaxed">
                A plataforma que traz os padrões do Linear, Notion e Stripe para clínicas e consultórios no Brasil.
                Sem legado, sem ruído, sem formulários tristes.
              </p>
              <div className="flex items-center gap-3 mt-8 flex-wrap">
                <Link href="/app/dashboard">
                  <Button variant="accent" size="lg">
                    Ver demo ao vivo
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
                <Link href="#precos">
                  <Button variant="inverse" size="lg">
                    Conhecer os preços
                  </Button>
                </Link>
              </div>
              <div className="flex items-center gap-6 mt-8 pt-6 border-t border-om-cream/10">
                <div className="flex items-center gap-2">
                  <div className="flex -space-x-2">
                    {[45, 12, 47, 26].map((i) => (
                      <div
                        key={i}
                        className="h-8 w-8 rounded-full bg-om-cream ring-2 ring-om-black overflow-hidden"
                      >
                        <Image
                          src={`https://i.pravatar.cc/100?img=${i}`}
                          alt=""
                          width={32}
                          height={32}
                          className="object-cover"
                        />
                      </div>
                    ))}
                  </div>
                  <div className="text-body-sm">
                    <span className="font-bold text-om-yellow">200+ médicos</span>
                    <span className="text-om-cream/60"> no beta</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating dashboard mockup */}
            <div className="relative">
              <div className="absolute inset-0 bg-om-yellow/20 blur-3xl rounded-full" />
              <div className="relative bg-white rounded-2xl shadow-2xl border border-om-cream/10 overflow-hidden transform rotate-1 hover:rotate-0 transition-transform duration-500">
                <div className="flex items-center gap-1.5 p-3 border-b border-om-black/[0.06] bg-om-mist/50">
                  <div className="h-2.5 w-2.5 rounded-full bg-om-danger" />
                  <div className="h-2.5 w-2.5 rounded-full bg-om-warning" />
                  <div className="h-2.5 w-2.5 rounded-full bg-om-success" />
                  <div className="ml-3 text-caption text-om-stone-600 font-mono">operamed.com.br/app</div>
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <div className="text-micro uppercase tracking-wider text-om-stone-600">
                        Faturamento
                      </div>
                      <div className="font-display font-bold text-2xl text-om-black mt-0.5">
                        R$ 47.320
                      </div>
                    </div>
                    <Badge variant="accent">
                      <TrendingUp className="h-3 w-3" />
                      +12%
                    </Badge>
                  </div>
                  <div className="h-24 bg-gradient-to-b from-om-yellow/40 to-transparent rounded-lg mb-4 relative overflow-hidden">
                    <svg viewBox="0 0 200 60" className="w-full h-full">
                      <path
                        d="M0,50 Q20,40 40,35 T80,25 T120,20 T160,15 T200,10"
                        fill="none"
                        stroke="#0A0A0B"
                        strokeWidth="2"
                      />
                    </svg>
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    {["Consultas", "Ticket", "Ocupação"].map((label, i) => (
                      <div key={label} className="p-2 bg-om-mist/40 rounded-lg">
                        <div className="text-[10px] uppercase text-om-stone-600">{label}</div>
                        <div className="font-mono font-bold text-body-sm mt-0.5">
                          {["142", "R$ 333", "87%"][i]}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              <div className="absolute -bottom-6 -right-6 bg-om-yellow rounded-xl p-4 shadow-xl rotate-3 hover:rotate-0 transition-transform">
                <div className="flex items-center gap-2 text-om-black">
                  <Zap className="h-4 w-4" />
                  <span className="font-display font-bold text-body-sm">
                    Load em 0.8s
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Logo strip */}
      <section className="py-12 border-b border-om-black/[0.06]">
        <div className="max-w-[1200px] mx-auto px-6">
          <p className="text-center text-micro uppercase tracking-wider text-om-stone-600 font-semibold mb-8">
            Usado por clínicas em 12 estados
          </p>
          <div className="grid grid-cols-2 md:grid-cols-6 gap-8 items-center opacity-50 hover:opacity-75 transition-opacity">
            {clinicLogos.map((name) => (
              <div
                key={name}
                className="text-center font-display font-semibold text-heading-md text-om-stone-600"
              >
                {name}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-24 bg-om-cream">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <Badge variant="outline" className="mb-4">Produto</Badge>
            <h2 className="font-display font-bold text-display-lg tracking-tight">
              Tudo que sua clínica precisa. Nada que ela não precisa.
            </h2>
            <p className="text-body-lg text-om-stone-600 mt-4">
              Seis módulos pensados como um só. Não é software de hospital que viraram clinica — é um
              produto feito do zero para o dia a dia real.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {features.map((f, i) => (
              <Card
                key={f.title}
                className={
                  i === 0
                    ? "p-6 bg-om-black text-om-cream border-om-black hover:-translate-y-1 transition-transform"
                    : "p-6 hover:-translate-y-1 hover:shadow-md transition-all"
                }
              >
                <div
                  className={`h-10 w-10 rounded-lg flex items-center justify-center mb-4 ${
                    i === 0 ? "bg-om-yellow text-om-black" : "bg-om-yellow-soft text-om-black"
                  }`}
                >
                  <f.icon className="h-5 w-5" />
                </div>
                <h3 className="font-display font-semibold text-heading-lg mb-2">{f.title}</h3>
                <p className={`text-body-sm leading-relaxed ${i === 0 ? "text-om-cream/70" : "text-om-stone-600"}`}>
                  {f.description}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="depoimentos" className="py-24 bg-white border-y border-om-black/[0.06]">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <Badge variant="outline" className="mb-4">Depoimentos</Badge>
            <h2 className="font-display font-bold text-display-lg tracking-tight">
              Médicos que dormem melhor.
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <Card key={t.name} className="p-6 hover:shadow-md transition-shadow">
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-om-yellow text-om-yellow" />
                  ))}
                </div>
                <p className="font-display text-heading-md leading-relaxed mb-6">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div className="flex items-center gap-3 pt-4 border-t border-om-black/[0.06]">
                  <Avatar src={t.avatar} name={t.name} size="md" />
                  <div>
                    <div className="font-medium text-body-sm">{t.name}</div>
                    <div className="text-caption text-om-stone-600">{t.role}</div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="precos" className="py-24">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <Badge variant="outline" className="mb-4">Preços</Badge>
            <h2 className="font-display font-bold text-display-lg tracking-tight">
              Preço honesto. Sem pegadinha.
            </h2>
            <p className="text-body-lg text-om-stone-600 mt-4">
              14 dias grátis. Cancelamento a qualquer momento. Exportação de dados garantida.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-4 max-w-5xl mx-auto">
            {pricing.map((plan) => (
              <Card
                key={plan.name}
                className={
                  plan.featured
                    ? "p-8 border-om-yellow border-2 relative overflow-hidden"
                    : "p-8"
                }
              >
                {plan.featured && (
                  <div className="absolute top-0 right-0 bg-om-yellow text-om-black text-micro font-bold uppercase tracking-wider px-3 py-1 rounded-bl-lg">
                    Mais popular
                  </div>
                )}
                <div className="mb-6">
                  <h3 className="font-display font-bold text-heading-lg">{plan.name}</h3>
                  <p className="text-body-sm text-om-stone-600 mt-1">{plan.description}</p>
                </div>
                <div className="mb-6">
                  <span className="font-display font-bold text-display-md tracking-tight">
                    {plan.price}
                  </span>
                  <span className="text-body-sm text-om-stone-600 ml-1">{plan.period}</span>
                </div>
                <Button
                  variant={plan.featured ? "primary" : "outline"}
                  size="md"
                  className="w-full mb-6"
                >
                  {plan.cta}
                </Button>
                <ul className="space-y-2.5">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-body-sm">
                      <Check className="h-4 w-4 text-om-success shrink-0 mt-0.5" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-24 bg-om-mist/40">
        <div className="max-w-[800px] mx-auto px-6">
          <div className="text-center mb-12">
            <Badge variant="outline" className="mb-4">FAQ</Badge>
            <h2 className="font-display font-bold text-display-lg tracking-tight">
              Perguntas frequentes.
            </h2>
          </div>
          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <details
                key={i}
                className="group rounded-xl bg-white p-5 border border-om-black/[0.06] cursor-pointer"
              >
                <summary className="flex items-center justify-between list-none">
                  <span className="font-display font-semibold text-heading-md pr-4">{faq.q}</span>
                  <div className="h-6 w-6 rounded-full bg-om-black/5 flex items-center justify-center shrink-0 group-open:bg-om-yellow transition-colors">
                    <span className="text-om-black font-bold">+</span>
                  </div>
                </summary>
                <p className="mt-4 text-body text-om-stone-600 leading-relaxed">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 bg-om-black text-om-cream grain-overlay">
        <div className="max-w-[800px] mx-auto px-6 text-center">
          <h2 className="font-display font-bold text-display-xl tracking-tight">
            Sua próxima consulta começa aqui.
          </h2>
          <p className="text-body-lg text-om-cream/70 mt-6 max-w-xl mx-auto">
            14 dias grátis. Migração assistida. Sem cartão de crédito para começar.
          </p>
          <div className="flex items-center justify-center gap-3 mt-10 flex-wrap">
            <Link href="/app/dashboard">
              <Button variant="accent" size="lg">
                Começar agora
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Button variant="inverse" size="lg">
              Falar com vendas
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-om-ink text-om-cream/70 py-16">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-8 mb-12">
            <div>
              <Link href="/" className="flex items-center gap-2 mb-4">
                <div className="h-8 w-8 rounded-lg bg-om-yellow flex items-center justify-center">
                  <span className="font-display font-bold text-om-black">O</span>
                </div>
                <span className="font-display font-bold text-om-cream">OperaMed</span>
              </Link>
              <p className="text-body-sm">Gestão médica que respeita o seu tempo.</p>
            </div>
            <div>
              <h4 className="text-micro uppercase tracking-wider text-om-cream font-semibold mb-4">
                Produto
              </h4>
              <ul className="space-y-2 text-body-sm">
                <li>Agenda</li>
                <li>Pacientes</li>
                <li>Financeiro</li>
                <li>CRM</li>
              </ul>
            </div>
            <div>
              <h4 className="text-micro uppercase tracking-wider text-om-cream font-semibold mb-4">
                Empresa
              </h4>
              <ul className="space-y-2 text-body-sm">
                <li>Sobre</li>
                <li>Blog</li>
                <li>Carreiras</li>
                <li>Contato</li>
              </ul>
            </div>
            <div>
              <h4 className="text-micro uppercase tracking-wider text-om-cream font-semibold mb-4">
                Legal
              </h4>
              <ul className="space-y-2 text-body-sm">
                <li>Termos</li>
                <li>Privacidade</li>
                <li>LGPD</li>
                <li>Segurança</li>
              </ul>
            </div>
          </div>
          <div className="pt-8 border-t border-white/[0.08] flex justify-between items-center flex-wrap gap-4 text-caption">
            <div>© 2026 OperaMed Tecnologia Ltda · CNPJ 00.000.000/0001-00</div>
            <div>São Paulo · Brasil</div>
          </div>
        </div>
      </footer>
    </div>
  );
}
