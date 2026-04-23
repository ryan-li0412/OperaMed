import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  Phone,
  Mail,
  MapPin,
  Calendar,
  AlertTriangle,
  Pill,
  MessageSquare,
  Plus,
  FileText,
  Upload,
} from "lucide-react";
import { Topbar } from "@/components/layout/topbar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar } from "@/components/ui/avatar";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { getPatientById, appointments } from "@/lib/mock";
import {
  calculateAge,
  formatCPF,
  formatCurrency,
  formatPhone,
  formatRelativeDate,
} from "@/lib/utils";

export default function PatientProfilePage({ params }: { params: { id: string } }) {
  const patient = getPatientById(params.id);
  if (!patient) return notFound();

  const patientAppts = appointments.filter((a) => a.patientId === patient.id);

  return (
    <>
      <Topbar
        actions={
          <>
            <Button variant="outline" size="sm">
              <MessageSquare className="h-3.5 w-3.5" />
              Mensagem
            </Button>
            <Button variant="accent" size="sm">
              <Plus className="h-3.5 w-3.5" />
              Nova consulta
            </Button>
          </>
        }
      />

      <div className="p-8 max-w-[1200px] mx-auto space-y-6">
        <Link
          href="/app/pacientes"
          className="inline-flex items-center gap-1.5 text-body-sm text-om-stone-600 hover:text-om-black transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Voltar para pacientes
        </Link>

        {/* Hero card */}
        <Card className="overflow-hidden">
          <div className="bg-gradient-to-br from-om-black to-om-ink h-32 relative grain-overlay">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(245,230,99,0.15),transparent_50%)]" />
          </div>
          <CardContent className="pt-0 pb-6 px-6 -mt-16 relative">
            <div className="flex items-end gap-6 flex-wrap">
              <Avatar src={patient.avatar} name={patient.name} size="2xl" ring />
              <div className="flex-1 min-w-0 pb-2">
                <div className="flex items-center gap-2 mb-1">
                  {patient.tags.map((tag) => (
                    <Badge
                      key={tag}
                      variant={tag === "VIP" ? "accent" : "outline"}
                    >
                      {tag}
                    </Badge>
                  ))}
                </div>
                <h1 className="font-display font-bold text-display-md tracking-tight">
                  {patient.name}
                </h1>
                <div className="flex items-center gap-4 text-body-sm text-om-stone-600 mt-1 flex-wrap">
                  <span>{calculateAge(patient.birthdate)} anos</span>
                  <span>•</span>
                  <span>{patient.gender === "F" ? "Feminino" : "Masculino"}</span>
                  <span>•</span>
                  <span className="font-mono">Sangue {patient.bloodType}</span>
                  <span>•</span>
                  <span>CPF {formatCPF(patient.cpf)}</span>
                </div>
              </div>
              <div className="flex items-center gap-6 pb-2">
                <div>
                  <div className="text-micro uppercase tracking-wider text-om-stone-600 font-semibold">
                    Total
                  </div>
                  <div className="font-display font-bold text-heading-lg tabular-nums">
                    {patient.totalVisits}
                  </div>
                  <div className="text-caption text-om-stone-600">visitas</div>
                </div>
                <div className="h-10 w-px bg-om-black/10" />
                <div>
                  <div className="text-micro uppercase tracking-wider text-om-stone-600 font-semibold">
                    LTV
                  </div>
                  <div className="font-display font-bold text-heading-lg tabular-nums">
                    {formatCurrency(patient.lifetimeValue)}
                  </div>
                  <div className="text-caption text-om-stone-600">
                    desde {new Date(patient.createdAt).getFullYear()}
                  </div>
                </div>
              </div>
            </div>

            {/* Allergies warning */}
            {patient.allergies.length > 0 && (
              <div className="mt-6 flex items-center gap-3 p-3 rounded-lg bg-om-danger/5 border border-om-danger/20">
                <AlertTriangle className="h-4 w-4 text-om-danger shrink-0" />
                <div className="text-body-sm text-om-danger font-medium">
                  Alergia a {patient.allergies.join(", ")}
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Tabs */}
        <Tabs defaultValue="visao">
          <TabsList>
            <TabsTrigger value="visao">Visão geral</TabsTrigger>
            <TabsTrigger value="historico">Histórico clínico</TabsTrigger>
            <TabsTrigger value="financeiro">Financeiro</TabsTrigger>
            <TabsTrigger value="documentos">Documentos</TabsTrigger>
            <TabsTrigger value="anotacoes">Anotações</TabsTrigger>
          </TabsList>

          <TabsContent value="visao" className="mt-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Timeline */}
              <Card className="lg:col-span-2">
                <CardHeader>
                  <CardTitle>Histórico de visitas</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="relative">
                    <div className="absolute left-3 top-2 bottom-2 w-px bg-om-black/[0.06]" />
                    <div className="space-y-5">
                      {patientAppts.reverse().slice(0, 6).map((apt) => (
                        <div key={apt.id} className="flex gap-4 relative">
                          <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-om-yellow ring-4 ring-white z-10">
                            <div className="h-2 w-2 rounded-full bg-om-black" />
                          </div>
                          <div className="flex-1 bg-om-mist/40 rounded-lg p-4">
                            <div className="flex items-start justify-between gap-2 mb-1">
                              <div>
                                <div className="font-medium text-body-sm capitalize">
                                  {apt.type} · {apt.room}
                                </div>
                                <div className="text-caption text-om-stone-600 font-mono">
                                  {new Date(apt.start).toLocaleString("pt-BR", {
                                    dateStyle: "long",
                                    timeStyle: "short",
                                  })}
                                </div>
                              </div>
                              <Badge variant="default">
                                {formatCurrency(apt.value)}
                              </Badge>
                            </div>
                            {apt.notes && (
                              <p className="text-body-sm text-om-stone-600 mt-2">
                                {apt.notes}
                              </p>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Side info */}
              <div className="space-y-6">
                {/* Contact */}
                <Card>
                  <CardHeader>
                    <CardTitle>Contato</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex items-center gap-3">
                      <Phone className="h-4 w-4 text-om-stone-600" />
                      <span className="text-body-sm">{formatPhone(patient.phone)}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Mail className="h-4 w-4 text-om-stone-600" />
                      <span className="text-body-sm truncate">{patient.email}</span>
                    </div>
                    <div className="flex items-start gap-3">
                      <MapPin className="h-4 w-4 text-om-stone-600 mt-0.5" />
                      <div className="text-body-sm">
                        {patient.address.street}
                        <div className="text-caption text-om-stone-600">
                          {patient.address.neighborhood} · {patient.address.city}/{patient.address.state}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Medications */}
                {patient.medications.length > 0 && (
                  <Card>
                    <CardHeader>
                      <CardTitle>Medicações atuais</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      {patient.medications.map((med, i) => (
                        <div key={i} className="flex items-start gap-3">
                          <div className="flex h-8 w-8 items-center justify-center rounded-md bg-om-yellow-soft shrink-0">
                            <Pill className="h-4 w-4 text-om-black" />
                          </div>
                          <div className="flex-1">
                            <div className="font-medium text-body-sm">{med.name}</div>
                            <div className="text-caption text-om-stone-600">
                              {med.dose} · {med.frequency}
                            </div>
                          </div>
                        </div>
                      ))}
                    </CardContent>
                  </Card>
                )}

                {/* Emergency contact */}
                <Card>
                  <CardHeader>
                    <CardTitle>Contato de emergência</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="font-medium text-body-sm">
                      {patient.emergencyContact.name}
                    </div>
                    <div className="text-caption text-om-stone-600">
                      {patient.emergencyContact.relation}
                    </div>
                    <div className="text-body-sm font-mono mt-2 tabular-nums">
                      {formatPhone(patient.emergencyContact.phone)}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="historico" className="mt-6">
            <Card className="p-12 text-center">
              <FileText className="h-10 w-10 mx-auto text-om-stone-400 mb-3" />
              <div className="text-body text-om-stone-600">
                Histórico clínico detalhado aparecerá aqui.
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="financeiro" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle>Transações</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {patientAppts.map((apt) => (
                    <div
                      key={apt.id}
                      className="flex items-center justify-between p-3 rounded-lg hover:bg-om-mist/60"
                    >
                      <div>
                        <div className="text-body-sm font-medium capitalize">{apt.type}</div>
                        <div className="text-caption text-om-stone-600 font-mono">
                          {new Date(apt.start).toLocaleDateString("pt-BR")}
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <Badge variant={apt.paymentStatus === "pago" ? "success" : "warning"}>
                          {apt.paymentStatus === "pago" ? "Pago" : "Pendente"}
                        </Badge>
                        <div className="font-mono font-medium tabular-nums">
                          {formatCurrency(apt.value)}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="documentos" className="mt-6">
            <Card className="p-12 text-center">
              <Upload className="h-10 w-10 mx-auto text-om-stone-400 mb-3" />
              <div className="text-body text-om-stone-600 mb-2">
                Nenhum documento. Arraste arquivos ou clique para enviar.
              </div>
              <Button variant="outline" size="sm" className="mt-3">
                Selecionar arquivos
              </Button>
            </Card>
          </TabsContent>

          <TabsContent value="anotacoes" className="mt-6">
            <Card>
              <CardContent className="pt-6">
                <textarea
                  className="w-full min-h-[200px] p-4 bg-om-mist/40 rounded-lg border-0 focus:outline-none focus:ring-2 focus:ring-om-yellow resize-none text-body"
                  placeholder="Escreva suas anotações sobre este paciente..."
                />
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </>
  );
}
