import {
  Building2,
  Users,
  Plug,
  CreditCard,
  Bell,
  Shield,
  Globe,
  ChevronRight,
  Check,
} from "lucide-react";
import { Topbar } from "@/components/layout/topbar";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input, Label } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Avatar } from "@/components/ui/avatar";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { doctors } from "@/lib/mock";

export default function SettingsPage() {
  return (
    <>
      <Topbar title="Configurações" subtitle="Gerencie sua clínica e equipe" />

      <div className="p-8 max-w-[1100px] mx-auto">
        <Tabs defaultValue="clinica">
          <TabsList className="mb-6">
            <TabsTrigger value="clinica">
              <Building2 className="h-3.5 w-3.5 mr-1.5" />
              Clínica
            </TabsTrigger>
            <TabsTrigger value="equipe">
              <Users className="h-3.5 w-3.5 mr-1.5" />
              Equipe
            </TabsTrigger>
            <TabsTrigger value="integracoes">
              <Plug className="h-3.5 w-3.5 mr-1.5" />
              Integrações
            </TabsTrigger>
            <TabsTrigger value="faturamento">
              <CreditCard className="h-3.5 w-3.5 mr-1.5" />
              Faturamento
            </TabsTrigger>
            <TabsTrigger value="notificacoes">
              <Bell className="h-3.5 w-3.5 mr-1.5" />
              Notificações
            </TabsTrigger>
            <TabsTrigger value="seguranca">
              <Shield className="h-3.5 w-3.5 mr-1.5" />
              Segurança
            </TabsTrigger>
          </TabsList>

          <TabsContent value="clinica">
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Dados da clínica</CardTitle>
                  <CardDescription>
                    Informações visíveis para pacientes e em documentos emitidos.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <Label>Nome da clínica</Label>
                      <Input defaultValue="Clínica Aurora" />
                    </div>
                    <div>
                      <Label>CNPJ</Label>
                      <Input defaultValue="12.345.678/0001-90" />
                    </div>
                    <div>
                      <Label>Telefone</Label>
                      <Input defaultValue="(11) 3456-7890" />
                    </div>
                    <div>
                      <Label>E-mail</Label>
                      <Input defaultValue="contato@clinicaaurora.com.br" />
                    </div>
                    <div className="md:col-span-2">
                      <Label>Endereço</Label>
                      <Input defaultValue="R. Augusta, 1200 · Consolação · São Paulo/SP" />
                    </div>
                  </div>
                  <div className="flex items-center gap-3 pt-4 border-t border-om-black/[0.06]">
                    <Button variant="primary">Salvar alterações</Button>
                    <Button variant="ghost">Cancelar</Button>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Horário de atendimento</CardTitle>
                  <CardDescription>Define a disponibilidade padrão da agenda.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-2">
                  {["Segunda", "Terça", "Quarta", "Quinta", "Sexta", "Sábado", "Domingo"].map(
                    (day, i) => (
                      <div
                        key={day}
                        className="flex items-center justify-between py-3 border-b border-om-black/[0.04] last:border-b-0"
                      >
                        <div className="flex items-center gap-3">
                          <input
                            type="checkbox"
                            defaultChecked={i < 5}
                            className="h-4 w-4 rounded border-om-black/20 accent-om-yellow"
                          />
                          <span className="font-medium text-body-sm w-20">{day}</span>
                        </div>
                        {i < 5 ? (
                          <div className="flex items-center gap-2 font-mono text-body-sm">
                            <span>08:00</span>
                            <span className="text-om-stone-600">→</span>
                            <span>18:00</span>
                          </div>
                        ) : i === 5 ? (
                          <span className="text-body-sm text-om-stone-600">09:00 → 13:00</span>
                        ) : (
                          <span className="text-body-sm text-om-stone-600">Fechado</span>
                        )}
                      </div>
                    )
                  )}
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="equipe">
            <Card>
              <CardHeader className="flex-row items-center justify-between space-y-0">
                <div>
                  <CardTitle>Equipe</CardTitle>
                  <CardDescription>{doctors.length} médicos + 2 secretárias</CardDescription>
                </div>
                <Button variant="accent" size="sm">
                  Convidar membro
                </Button>
              </CardHeader>
              <CardContent className="space-y-2">
                {doctors.map((d) => (
                  <div
                    key={d.id}
                    className="flex items-center gap-4 p-3 rounded-lg hover:bg-om-mist/60 transition-colors"
                  >
                    <Avatar src={d.avatar} name={d.name} size="md" status="online" />
                    <div className="flex-1">
                      <div className="font-medium text-body-sm">{d.name}</div>
                      <div className="text-caption text-om-stone-600">
                        {d.specialty} · {d.crm}
                      </div>
                    </div>
                    <Badge variant="outline">Médico</Badge>
                    <Button variant="ghost" size="icon-sm">
                      <ChevronRight className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
                <div className="flex items-center gap-4 p-3 rounded-lg hover:bg-om-mist/60 transition-colors">
                  <Avatar
                    src="https://i.pravatar.cc/200?img=40"
                    name="Ana Clara Silva"
                    size="md"
                    status="online"
                  />
                  <div className="flex-1">
                    <div className="font-medium text-body-sm">Ana Clara Silva</div>
                    <div className="text-caption text-om-stone-600">Secretária · Recepção</div>
                  </div>
                  <Badge variant="default">Secretária</Badge>
                  <Button variant="ghost" size="icon-sm">
                    <ChevronRight className="h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="integracoes">
            <Card>
              <CardHeader>
                <CardTitle>Integrações disponíveis</CardTitle>
                <CardDescription>
                  Conecte o OperaMed com ferramentas que você já usa.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {[
                  { name: "WhatsApp Business", desc: "Lembretes e confirmações automáticas", connected: true, color: "bg-green-500" },
                  { name: "Google Calendar", desc: "Sincronize sua agenda pessoal", connected: true, color: "bg-blue-500" },
                  { name: "Instagram", desc: "Receba DMs como leads", connected: false, color: "bg-pink-500" },
                  { name: "NFSe SP", desc: "Emissão automática de nota fiscal", connected: true, color: "bg-om-black" },
                  { name: "Receita Saúde", desc: "Dedução de IR automática para pacientes", connected: false, color: "bg-om-success" },
                ].map((int) => (
                  <div
                    key={int.name}
                    className="flex items-center gap-4 p-4 rounded-lg border border-om-black/[0.06]"
                  >
                    <div className={`h-10 w-10 rounded-lg ${int.color} flex items-center justify-center`}>
                      <Globe className="h-5 w-5 text-white" />
                    </div>
                    <div className="flex-1">
                      <div className="font-medium text-body-sm">{int.name}</div>
                      <div className="text-caption text-om-stone-600">{int.desc}</div>
                    </div>
                    {int.connected ? (
                      <Badge variant="success">
                        <Check className="h-3 w-3" />
                        Conectado
                      </Badge>
                    ) : (
                      <Button variant="outline" size="sm">Conectar</Button>
                    )}
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="faturamento">
            <div className="space-y-6">
              <Card className="bg-gradient-to-br from-om-black to-om-ink text-om-cream border-om-black overflow-hidden grain-overlay">
                <CardContent className="p-6 relative">
                  <div className="flex items-start justify-between">
                    <div>
                      <Badge variant="accent">Plano atual</Badge>
                      <div className="font-display font-bold text-display-md mt-3">Clínica</div>
                      <div className="text-body-sm text-om-cream/70">
                        Até 5 médicos · R$ 349/mês
                      </div>
                    </div>
                    <Button variant="accent">Upgrade</Button>
                  </div>
                  <div className="mt-6 pt-6 border-t border-white/10 text-caption text-om-cream/60">
                    Próxima cobrança · 23 de maio de 2026
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Histórico de faturas</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  {["Abril 2026", "Março 2026", "Fevereiro 2026"].map((month, i) => (
                    <div
                      key={month}
                      className="flex items-center justify-between p-3 rounded-lg hover:bg-om-mist/60"
                    >
                      <div>
                        <div className="font-medium text-body-sm">OperaMed · {month}</div>
                        <div className="text-caption text-om-stone-600 font-mono">
                          Fatura #{2026000 + i}
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <Badge variant="success">Paga</Badge>
                        <span className="font-mono font-medium tabular-nums">R$ 349,00</span>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="notificacoes">
            <Card>
              <CardHeader>
                <CardTitle>Preferências de notificação</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {[
                  "Nova consulta agendada",
                  "Paciente confirmou consulta",
                  "Paciente cancelou consulta",
                  "Lembrete 1h antes",
                  "Pagamento recebido",
                  "Novo lead no CRM",
                ].map((n, i) => (
                  <div
                    key={n}
                    className="flex items-center justify-between py-2 border-b border-om-black/[0.04] last:border-b-0"
                  >
                    <span className="text-body-sm font-medium">{n}</span>
                    <div className="flex items-center gap-6">
                      <label className="flex items-center gap-1.5 text-caption text-om-stone-600">
                        <input
                          type="checkbox"
                          defaultChecked={i !== 2}
                          className="h-3.5 w-3.5 rounded border-om-black/20 accent-om-yellow"
                        />
                        E-mail
                      </label>
                      <label className="flex items-center gap-1.5 text-caption text-om-stone-600">
                        <input
                          type="checkbox"
                          defaultChecked={i < 2}
                          className="h-3.5 w-3.5 rounded border-om-black/20 accent-om-yellow"
                        />
                        Push
                      </label>
                      <label className="flex items-center gap-1.5 text-caption text-om-stone-600">
                        <input
                          type="checkbox"
                          defaultChecked={false}
                          className="h-3.5 w-3.5 rounded border-om-black/20 accent-om-yellow"
                        />
                        SMS
                      </label>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="seguranca">
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Autenticação em dois fatores</CardTitle>
                  <CardDescription>
                    Adicione uma camada extra de segurança via aplicativo autenticador.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-medium text-body-sm">App autenticador</div>
                      <div className="text-caption text-om-stone-600">
                        Google Authenticator, Authy
                      </div>
                    </div>
                    <Button variant="accent" size="sm">Ativar</Button>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Sessões ativas</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  {[
                    { device: "MacBook Pro · Safari", loc: "São Paulo, SP", current: true },
                    { device: "iPhone 15 · App iOS", loc: "São Paulo, SP", current: false },
                  ].map((s, i) => (
                    <div
                      key={i}
                      className="flex items-center justify-between p-3 rounded-lg bg-om-mist/40"
                    >
                      <div>
                        <div className="font-medium text-body-sm">{s.device}</div>
                        <div className="text-caption text-om-stone-600">
                          {s.loc} · há {i === 0 ? "2 min" : "3h"}
                        </div>
                      </div>
                      {s.current ? (
                        <Badge variant="success">Atual</Badge>
                      ) : (
                        <Button variant="ghost" size="sm" className="text-om-danger">
                          Desconectar
                        </Button>
                      )}
                    </div>
                  ))}
                </CardContent>
              </Card>

              <Card className="border-om-danger/30 bg-om-danger/5">
                <CardHeader>
                  <CardTitle className="text-om-danger">Zona de risco</CardTitle>
                  <CardDescription>
                    Ações irreversíveis. Tenha certeza antes de prosseguir.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Button variant="destructive" size="sm">
                    Excluir conta permanentemente
                  </Button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </>
  );
}
