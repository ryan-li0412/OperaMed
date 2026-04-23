import type { Doctor } from "./types";

export const doctors: Doctor[] = [
  {
    id: "dr_camila",
    name: "Dra. Camila Ferreira",
    specialty: "Cardiologia",
    crm: "CRM/SP 128.456",
    avatar: "https://i.pravatar.cc/200?img=47",
    color: "#F5E663",
  },
  {
    id: "dr_rafael",
    name: "Dr. Rafael Souza",
    specialty: "Clínico Geral",
    crm: "CRM/SP 98.210",
    avatar: "https://i.pravatar.cc/200?img=12",
    color: "#5A7A8C",
  },
  {
    id: "dr_paula",
    name: "Dra. Paula Mendonça",
    specialty: "Endocrinologia",
    crm: "CRM/SP 135.882",
    avatar: "https://i.pravatar.cc/200?img=45",
    color: "#5E8B6F",
  },
];

export const currentDoctor = doctors[0];
