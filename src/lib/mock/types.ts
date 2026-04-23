export type Gender = "F" | "M" | "O";
export type AppointmentType = "consulta" | "retorno" | "procedimento" | "bloqueio";
export type AppointmentStatus = "confirmada" | "pendente" | "realizada" | "cancelada" | "no_show";
export type PaymentStatus = "pago" | "pendente" | "atrasado";
export type LeadStage = "novo" | "primeiro_contato" | "agendado" | "compareceu" | "convertido";
export type LeadSource = "instagram" | "google" | "indicacao" | "whatsapp" | "site";

export interface Patient {
  id: string;
  name: string;
  cpf: string;
  birthdate: string;
  gender: Gender;
  phone: string;
  email: string;
  avatar: string;
  plano: string;
  bloodType: string;
  allergies: string[];
  chronicConditions: string[];
  medications: { name: string; dose: string; frequency: string }[];
  emergencyContact: { name: string; relation: string; phone: string };
  address: { street: string; neighborhood: string; city: string; state: string; cep: string };
  tags: string[];
  totalVisits: number;
  lifetimeValue: number;
  noShowRate: number;
  createdAt: string;
  lastVisitAt: string;
  nextAppointment?: string;
}

export interface Doctor {
  id: string;
  name: string;
  specialty: string;
  crm: string;
  avatar: string;
  color: string;
}

export interface Appointment {
  id: string;
  patientId: string;
  doctorId: string;
  start: string;
  end: string;
  type: AppointmentType;
  status: AppointmentStatus;
  room: string;
  value: number;
  paymentStatus: PaymentStatus;
  notes?: string;
}

export interface FinancialEntry {
  id: string;
  type: "receita" | "despesa";
  category: string;
  subcategory: string;
  amount: number;
  date: string;
  status: PaymentStatus;
  paymentMethod: "pix" | "cartao" | "dinheiro" | "convenio" | "transferencia";
  patientId?: string;
  description: string;
}

export interface Lead {
  id: string;
  name: string;
  phone: string;
  email: string;
  source: LeadSource;
  stage: LeadStage;
  estimatedValue: number;
  avatar: string;
  lastContactAt: string;
  nextActionAt?: string;
  nextActionNote?: string;
  notes: string;
  tags: string[];
  createdAt: string;
}

export interface ActivityEntry {
  id: string;
  actor: string;
  actorAvatar: string;
  action: string;
  target: string;
  timestamp: string;
  type: "payment" | "patient" | "appointment" | "lead" | "system";
}
