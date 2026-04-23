import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { Appointment, Patient } from "@/lib/mock/types";

interface AppointmentItemProps {
  appointment: Appointment;
  patient?: Patient;
  compact?: boolean;
}

const statusConfig = {
  confirmada: { label: "Confirmada", variant: "success" as const },
  pendente: { label: "Pendente", variant: "warning" as const },
  realizada: { label: "Realizada", variant: "default" as const },
  cancelada: { label: "Cancelada", variant: "danger" as const },
  no_show: { label: "Não compareceu", variant: "danger" as const },
};

const typeColors: Record<Appointment["type"], string> = {
  consulta: "bg-om-blue",
  retorno: "bg-om-warning",
  procedimento: "bg-om-success",
  bloqueio: "bg-om-stone-400",
};

export function AppointmentItem({ appointment, patient, compact }: AppointmentItemProps) {
  const time = new Date(appointment.start).toLocaleTimeString("pt-BR", {
    hour: "2-digit",
    minute: "2-digit",
  });
  const endTime = new Date(appointment.end).toLocaleTimeString("pt-BR", {
    hour: "2-digit",
    minute: "2-digit",
  });
  const status = statusConfig[appointment.status];

  if (appointment.type === "bloqueio") {
    return (
      <div className="flex items-center gap-3 p-3 rounded-lg bg-om-mist/60 border border-om-black/[0.06] border-dashed">
        <div className="font-mono text-body-sm text-om-stone-600 w-12 tabular-nums">{time}</div>
        <div className="flex-1 text-body-sm text-om-stone-600">{appointment.notes || "Bloqueado"}</div>
      </div>
    );
  }

  return (
    <div className="group flex items-center gap-3 p-3 rounded-lg hover:bg-om-mist/60 transition-colors cursor-pointer">
      <div className="font-mono text-body-sm text-om-black w-12 tabular-nums">{time}</div>
      <div className={cn("h-10 w-1 rounded-full", typeColors[appointment.type])} />
      {patient && <Avatar src={patient.avatar} name={patient.name} size="sm" />}
      <div className="flex-1 min-w-0">
        <div className="font-medium text-body-sm text-om-black truncate">
          {patient?.name ?? "Paciente"}
        </div>
        {!compact && (
          <div className="text-caption text-om-stone-600 truncate">
            {time}–{endTime} · {appointment.room}
          </div>
        )}
      </div>
      {!compact && <Badge variant={status.variant}>{status.label}</Badge>}
    </div>
  );
}
