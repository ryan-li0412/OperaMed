import { HelpCircle, Book, MessageCircle, Mail, Zap } from "lucide-react";
import { Topbar } from "@/components/layout/topbar";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";

const categories = [
  {
    icon: Zap,
    title: "Primeiros passos",
    desc: "Configure sua clínica e importe pacientes em minutos.",
    articles: 12,
  },
  {
    icon: Book,
    title: "Agenda e consultas",
    desc: "Atalhos, drag-and-drop, bloqueios e recorrências.",
    articles: 24,
  },
  {
    icon: MessageCircle,
    title: "CRM e pacientes",
    desc: "Do primeiro contato à consulta convertida.",
    articles: 18,
  },
  {
    icon: HelpCircle,
    title: "Financeiro",
    desc: "Lançamentos, repasses, relatórios e DRE.",
    articles: 15,
  },
];

const faqs = [
  "Como importar pacientes do meu sistema anterior?",
  "Como configurar lembretes automáticos por WhatsApp?",
  "Como emitir nota fiscal de serviço?",
  "Como criar relatório de faturamento por convênio?",
  "Como dar acesso à minha secretária?",
];

export default function HelpPage() {
  return (
    <>
      <Topbar title="Central de ajuda" subtitle="Tire suas dúvidas ou fale com nosso time" />

      <div className="p-8 max-w-[1100px] mx-auto space-y-8">
        {/* Search hero */}
        <div className="text-center py-10">
          <h1 className="font-display font-bold text-display-lg tracking-tight mb-3">
            Como podemos ajudar?
          </h1>
          <p className="text-body-lg text-om-stone-600 mb-6">
            Busque em nossa base de conhecimento ou fale com nosso time.
          </p>
          <div className="max-w-xl mx-auto">
            <Input
              icon={<Search className="h-4 w-4" />}
              placeholder="Busque por 'lembrete', 'convênio', 'relatório'..."
              className="h-12 text-body-lg"
            />
          </div>
        </div>

        {/* Categories */}
        <div className="grid md:grid-cols-2 gap-4">
          {categories.map((cat) => (
            <Card
              key={cat.title}
              className="p-6 cursor-pointer hover:shadow-md hover:-translate-y-0.5 transition-all"
            >
              <div className="h-10 w-10 rounded-lg bg-om-yellow-soft flex items-center justify-center mb-4">
                <cat.icon className="h-5 w-5 text-om-black" />
              </div>
              <h3 className="font-display font-semibold text-heading-md mb-1">{cat.title}</h3>
              <p className="text-body-sm text-om-stone-600 mb-3">{cat.desc}</p>
              <div className="text-caption text-om-stone-600 font-medium">
                {cat.articles} artigos →
              </div>
            </Card>
          ))}
        </div>

        {/* Popular FAQs */}
        <Card>
          <CardContent className="p-6">
            <h3 className="font-display font-semibold text-heading-md mb-4">Perguntas populares</h3>
            <div className="divide-y divide-om-black/[0.04]">
              {faqs.map((q) => (
                <button
                  key={q}
                  className="w-full text-left py-3 hover:bg-om-mist/40 transition-colors -mx-6 px-6 flex items-center justify-between"
                >
                  <span className="text-body-sm font-medium">{q}</span>
                  <span className="text-om-stone-600">→</span>
                </button>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Contact */}
        <Card className="bg-om-black text-om-cream border-om-black overflow-hidden grain-overlay">
          <CardContent className="p-8 relative">
            <div className="flex items-center justify-between gap-4 flex-wrap">
              <div>
                <h3 className="font-display font-bold text-heading-lg">
                  Precisa de ajuda humana?
                </h3>
                <p className="text-body-sm text-om-cream/70 mt-1">
                  Nosso time responde em até 2 horas úteis.
                </p>
              </div>
              <div className="flex items-center gap-2">
                <Button variant="accent" size="md">
                  <MessageCircle className="h-4 w-4" />
                  Chat ao vivo
                </Button>
                <Button variant="inverse" size="md">
                  <Mail className="h-4 w-4" />
                  E-mail
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </>
  );
}
