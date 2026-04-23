import type { FinancialEntry } from "./types";

export const financialEntries: FinancialEntry[] = [
  // Receitas abril
  { id: "f_01", type: "receita", category: "Consultas", subcategory: "Particular", amount: 350, date: "2026-04-23", status: "pago", paymentMethod: "pix", patientId: "pat_01", description: "Consulta · Marina Silva" },
  { id: "f_02", type: "receita", category: "Consultas", subcategory: "Retorno", amount: 200, date: "2026-04-23", status: "pago", paymentMethod: "pix", patientId: "pat_02", description: "Retorno · Carlos Pereira" },
  { id: "f_03", type: "receita", category: "Procedimentos", subcategory: "Ecocardiograma", amount: 800, date: "2026-04-23", status: "pago", paymentMethod: "cartao", patientId: "pat_03", description: "Ecocardiograma · Juliana Costa" },
  { id: "f_04", type: "receita", category: "Consultas", subcategory: "Particular", amount: 350, date: "2026-04-22", status: "pago", paymentMethod: "pix", patientId: "pat_08", description: "Consulta · Ana Rocha" },
  { id: "f_05", type: "receita", category: "Consultas", subcategory: "Convênio", amount: 180, date: "2026-04-21", status: "pago", paymentMethod: "convenio", patientId: "pat_05", description: "Consulta Amil · Laura Dias" },
  { id: "f_06", type: "receita", category: "Consultas", subcategory: "Retorno", amount: 200, date: "2026-04-21", status: "pago", paymentMethod: "pix", patientId: "pat_07", description: "Retorno · Roberto Alves" },
  { id: "f_07", type: "receita", category: "Consultas", subcategory: "Particular", amount: 350, date: "2026-04-20", status: "pago", paymentMethod: "pix", patientId: "pat_01", description: "Consulta · Marina Silva" },
  { id: "f_08", type: "receita", category: "Consultas", subcategory: "Retorno", amount: 200, date: "2026-04-20", status: "pago", paymentMethod: "cartao", patientId: "pat_02", description: "Retorno · Carlos Pereira" },
  { id: "f_09", type: "receita", category: "Procedimentos", subcategory: "Teste ergométrico", amount: 800, date: "2026-04-20", status: "pago", paymentMethod: "cartao", patientId: "pat_04", description: "Teste ergométrico · Pedro Gomes" },
  { id: "f_10", type: "receita", category: "Consultas", subcategory: "Particular", amount: 350, date: "2026-04-18", status: "pago", paymentMethod: "pix", patientId: "pat_05", description: "Consulta · Laura Dias" },

  // Receitas pendentes
  { id: "f_11", type: "receita", category: "Consultas", subcategory: "Particular", amount: 350, date: "2026-04-24", status: "pendente", paymentMethod: "pix", patientId: "pat_04", description: "Consulta · Pedro Gomes" },
  { id: "f_12", type: "receita", category: "Consultas", subcategory: "Retorno", amount: 200, date: "2026-04-25", status: "pendente", paymentMethod: "pix", patientId: "pat_05", description: "Retorno · Laura Dias" },
  { id: "f_13", type: "receita", category: "Convênio", subcategory: "Repasse mensal", amount: 1200, date: "2026-04-26", status: "atrasado", paymentMethod: "transferencia", description: "Repasse Unimed · Março/2026" },

  // Despesas
  { id: "f_14", type: "despesa", category: "Aluguel", subcategory: "Consultório", amount: 4500, date: "2026-04-25", status: "pendente", paymentMethod: "transferencia", description: "Aluguel abril" },
  { id: "f_15", type: "despesa", category: "Utilidades", subcategory: "Energia", amount: 380, date: "2026-04-27", status: "pendente", paymentMethod: "pix", description: "Conta de luz" },
  { id: "f_16", type: "despesa", category: "Pessoal", subcategory: "Folha", amount: 8200, date: "2026-04-28", status: "pendente", paymentMethod: "transferencia", description: "Folha de pagamento · abril" },
  { id: "f_17", type: "despesa", category: "Utilidades", subcategory: "Internet", amount: 280, date: "2026-04-15", status: "pago", paymentMethod: "pix", description: "Internet abril" },
  { id: "f_18", type: "despesa", category: "Material", subcategory: "Insumos médicos", amount: 1450, date: "2026-04-10", status: "pago", paymentMethod: "cartao", description: "Insumos médicos" },
  { id: "f_19", type: "despesa", category: "Software", subcategory: "Assinaturas", amount: 349, date: "2026-04-05", status: "pago", paymentMethod: "cartao", description: "Software clínico" },
];

// Chart data: last 30 days revenue vs expenses
export const revenueChart = [
  { day: "24 mar", receitas: 1800, despesas: 420 },
  { day: "26 mar", receitas: 2100, despesas: 180 },
  { day: "28 mar", receitas: 2400, despesas: 350 },
  { day: "30 mar", receitas: 1950, despesas: 220 },
  { day: "01 abr", receitas: 2800, despesas: 4500 },
  { day: "03 abr", receitas: 2200, despesas: 280 },
  { day: "05 abr", receitas: 2650, despesas: 349 },
  { day: "07 abr", receitas: 1850, despesas: 120 },
  { day: "09 abr", receitas: 2400, despesas: 180 },
  { day: "11 abr", receitas: 2900, despesas: 450 },
  { day: "13 abr", receitas: 2150, despesas: 220 },
  { day: "15 abr", receitas: 2600, despesas: 280 },
  { day: "17 abr", receitas: 2450, despesas: 340 },
  { day: "19 abr", receitas: 1950, despesas: 150 },
  { day: "21 abr", receitas: 2750, despesas: 220 },
  { day: "23 abr", receitas: 2900, despesas: 390 },
];

export const faturamentoSparkline = [
  38, 42, 45, 41, 48, 52, 49, 54, 58, 55, 62, 59, 65, 68, 72, 78, 82, 85, 88, 92,
];

export const consultasSparkline = [8, 12, 10, 14, 11, 15, 14, 13, 16, 14, 18, 15, 17, 19, 16, 14];

export const categoryBreakdown = [
  { name: "Consultas", value: 38400, pct: 62 },
  { name: "Procedimentos", value: 18200, pct: 29 },
  { name: "Retornos", value: 5580, pct: 9 },
];
