"use client";

import * as React from "react";
import Link from "next/link";
import { Search, Filter, Plus, Download, MoreHorizontal, Phone, Mail } from "lucide-react";
import { Topbar } from "@/components/layout/topbar";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Avatar } from "@/components/ui/avatar";
import { patients } from "@/lib/mock";
import { calculateAge, formatPhone, formatRelativeDate } from "@/lib/utils";

export default function PatientsPage() {
  const [query, setQuery] = React.useState("");

  const filtered = patients.filter(
    (p) =>
      p.name.toLowerCase().includes(query.toLowerCase()) ||
      p.cpf.includes(query) ||
      p.phone.includes(query)
  );

  return (
    <>
      <Topbar
        title="Pacientes"
        subtitle={`${patients.length} cadastrados`}
        actions={
          <>
            <Button variant="outline" size="sm">
              <Download className="h-3.5 w-3.5" />
              Exportar
            </Button>
            <Button variant="accent" size="sm">
              <Plus className="h-3.5 w-3.5" />
              Novo paciente
            </Button>
          </>
        }
      />

      <div className="p-8 max-w-[1400px] mx-auto space-y-6">
        {/* Stats strip */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Card className="p-4">
            <div className="text-micro uppercase tracking-wider text-om-stone-600 font-semibold">
              Total
            </div>
            <div className="font-display font-bold text-2xl mt-1 tabular-nums">
              {patients.length}
            </div>
          </Card>
          <Card className="p-4">
            <div className="text-micro uppercase tracking-wider text-om-stone-600 font-semibold">
              Ativos este mês
            </div>
            <div className="font-display font-bold text-2xl mt-1 tabular-nums">
              {patients.filter((p) => p.lastVisitAt.startsWith("2026-04")).length}
            </div>
          </Card>
          <Card className="p-4">
            <div className="text-micro uppercase tracking-wider text-om-stone-600 font-semibold">
              Novos este mês
            </div>
            <div className="font-display font-bold text-2xl mt-1 tabular-nums">
              {patients.filter((p) => p.createdAt.startsWith("2026-04")).length}
            </div>
          </Card>
          <Card className="p-4">
            <div className="text-micro uppercase tracking-wider text-om-stone-600 font-semibold">
              VIP
            </div>
            <div className="font-display font-bold text-2xl mt-1 tabular-nums text-om-yellow-deep">
              {patients.filter((p) => p.tags.includes("VIP")).length}
            </div>
          </Card>
        </div>

        {/* Search + filters */}
        <div className="flex items-center gap-3 flex-wrap">
          <div className="flex-1 min-w-[280px] max-w-md">
            <Input
              icon={<Search className="h-4 w-4" />}
              placeholder="Buscar por nome, CPF ou telefone..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
          <Button variant="outline" size="md">
            <Filter className="h-4 w-4" />
            Filtros
          </Button>
          <div className="flex items-center gap-1 bg-white rounded-lg border border-om-black/[0.06] p-1">
            {["Todos", "Ativos", "VIP", "Novos"].map((f, i) => (
              <button
                key={f}
                className={`px-3 py-1.5 rounded-md text-body-sm font-medium transition-all ${
                  i === 0
                    ? "bg-om-black text-om-cream"
                    : "text-om-stone-600 hover:text-om-black"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        {/* Patients table */}
        <Card className="overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-om-black/[0.06] bg-om-mist/30">
                  <th className="text-left py-3 px-6 text-micro uppercase tracking-wider text-om-stone-600 font-semibold">
                    Paciente
                  </th>
                  <th className="text-left py-3 px-4 text-micro uppercase tracking-wider text-om-stone-600 font-semibold">
                    Contato
                  </th>
                  <th className="text-left py-3 px-4 text-micro uppercase tracking-wider text-om-stone-600 font-semibold">
                    Plano
                  </th>
                  <th className="text-left py-3 px-4 text-micro uppercase tracking-wider text-om-stone-600 font-semibold">
                    Última visita
                  </th>
                  <th className="text-left py-3 px-4 text-micro uppercase tracking-wider text-om-stone-600 font-semibold">
                    LTV
                  </th>
                  <th className="text-right py-3 px-6 text-micro uppercase tracking-wider text-om-stone-600 font-semibold">
                    Ações
                  </th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((p) => (
                  <tr
                    key={p.id}
                    className="border-b border-om-black/[0.04] last:border-b-0 hover:bg-om-mist/40 transition-colors group"
                  >
                    <td className="py-4 px-6">
                      <Link href={`/app/pacientes/${p.id}`} className="flex items-center gap-3">
                        <Avatar src={p.avatar} name={p.name} size="md" />
                        <div>
                          <div className="font-medium text-body-sm text-om-black flex items-center gap-2">
                            {p.name}
                            {p.tags.includes("VIP") && (
                              <Badge variant="accent" className="h-4 px-1.5 text-[9px]">
                                VIP
                              </Badge>
                            )}
                          </div>
                          <div className="text-caption text-om-stone-600">
                            {calculateAge(p.birthdate)} anos · {p.gender === "F" ? "Feminino" : "Masculino"}
                          </div>
                        </div>
                      </Link>
                    </td>
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-1.5 text-body-sm text-om-black">
                        <Phone className="h-3 w-3 text-om-stone-600" />
                        {formatPhone(p.phone)}
                      </div>
                      <div className="flex items-center gap-1.5 text-caption text-om-stone-600 mt-0.5 truncate max-w-[200px]">
                        <Mail className="h-3 w-3" />
                        {p.email}
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <Badge
                        variant={p.plano === "Particular" ? "accent" : "outline"}
                        className="font-medium"
                      >
                        {p.plano}
                      </Badge>
                    </td>
                    <td className="py-4 px-4">
                      <div className="text-body-sm text-om-black">
                        {formatRelativeDate(p.lastVisitAt)}
                      </div>
                      <div className="text-caption text-om-stone-600 font-mono tabular-nums">
                        {p.totalVisits} visitas
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <div className="font-mono text-body-sm font-medium tabular-nums">
                        R$ {p.lifetimeValue.toLocaleString("pt-BR")}
                      </div>
                    </td>
                    <td className="py-4 px-6 text-right">
                      <Button variant="ghost" size="icon-sm">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {filtered.length === 0 && (
            <div className="p-12 text-center">
              <div className="text-body text-om-stone-600">
                Nada por aqui. Tente outro termo.
              </div>
            </div>
          )}
        </Card>
      </div>
    </>
  );
}
