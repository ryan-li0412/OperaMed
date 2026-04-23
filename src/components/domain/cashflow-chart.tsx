"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { revenueChart } from "@/lib/mock/financials";
import { formatCurrency } from "@/lib/utils";

export function CashflowChart() {
  return (
    <div className="h-[300px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={revenueChart} margin={{ top: 10, right: 10, bottom: 0, left: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(11,18,32,0.06)" vertical={false} />
          <XAxis
            dataKey="day"
            stroke="#94A3B8"
            fontSize={11}
            tickLine={false}
            axisLine={false}
          />
          <YAxis
            stroke="#94A3B8"
            fontSize={11}
            tickLine={false}
            axisLine={false}
            tickFormatter={(v) => `${(v / 1000).toFixed(1)}k`}
            width={40}
          />
          <Tooltip
            cursor={{ fill: "rgba(37,99,235,0.08)" }}
            contentStyle={{
              background: "#0B1220",
              border: "none",
              borderRadius: "8px",
              fontSize: "13px",
              color: "#F8FAFC",
              padding: "8px 12px",
            }}
            labelStyle={{ color: "#60A5FA", fontWeight: 600 }}
            formatter={(value: number, name) => [
              formatCurrency(value),
              name === "receitas" ? "Receitas" : "Despesas",
            ]}
          />
          <Bar dataKey="receitas" stackId="a" fill="#2563EB" radius={[0, 0, 0, 0]} />
          <Bar dataKey="despesas" stackId="a" fill="#CBD5E1" radius={[3, 3, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
