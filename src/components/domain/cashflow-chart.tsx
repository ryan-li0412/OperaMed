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
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(10,10,11,0.06)" vertical={false} />
          <XAxis
            dataKey="day"
            stroke="#A8A8A3"
            fontSize={11}
            tickLine={false}
            axisLine={false}
          />
          <YAxis
            stroke="#A8A8A3"
            fontSize={11}
            tickLine={false}
            axisLine={false}
            tickFormatter={(v) => `${(v / 1000).toFixed(1)}k`}
            width={40}
          />
          <Tooltip
            cursor={{ fill: "rgba(245,230,99,0.15)" }}
            contentStyle={{
              background: "#0A0A0B",
              border: "none",
              borderRadius: "8px",
              fontSize: "13px",
              color: "#FAFAF7",
              padding: "8px 12px",
            }}
            labelStyle={{ color: "#F5E663", fontWeight: 600 }}
            formatter={(value: number, name) => [
              formatCurrency(value),
              name === "receitas" ? "Receitas" : "Despesas",
            ]}
          />
          <Bar dataKey="receitas" stackId="a" fill="#F5E663" radius={[0, 0, 0, 0]} />
          <Bar dataKey="despesas" stackId="a" fill="#2A2A2E" radius={[3, 3, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
