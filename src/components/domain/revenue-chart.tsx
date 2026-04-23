"use client";

import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";
import { revenueChart } from "@/lib/mock/financials";
import { formatCurrency } from "@/lib/utils";

export function RevenueChart() {
  return (
    <div className="h-[280px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={revenueChart} margin={{ top: 10, right: 10, bottom: 0, left: 0 }}>
          <defs>
            <linearGradient id="fillReceitas" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#F5E663" stopOpacity={0.6} />
              <stop offset="100%" stopColor="#F5E663" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="fillDespesas" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#2A2A2E" stopOpacity={0.4} />
              <stop offset="100%" stopColor="#2A2A2E" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(10,10,11,0.06)" vertical={false} />
          <XAxis
            dataKey="day"
            stroke="#A8A8A3"
            fontSize={12}
            tickLine={false}
            axisLine={false}
            dy={8}
          />
          <YAxis
            stroke="#A8A8A3"
            fontSize={12}
            tickLine={false}
            axisLine={false}
            tickFormatter={(v) => `${(v / 1000).toFixed(1)}k`}
            width={40}
          />
          <Tooltip
            cursor={{ stroke: "#0A0A0B", strokeWidth: 1, strokeDasharray: "4 4" }}
            contentStyle={{
              background: "#0A0A0B",
              border: "none",
              borderRadius: "8px",
              fontSize: "13px",
              color: "#FAFAF7",
              padding: "8px 12px",
            }}
            labelStyle={{ color: "#F5E663", fontWeight: 600, marginBottom: 4 }}
            formatter={(value: number, name) => [
              formatCurrency(value),
              name === "receitas" ? "Receitas" : "Despesas",
            ]}
          />
          <Area
            type="monotone"
            dataKey="receitas"
            stroke="#0A0A0B"
            strokeWidth={2}
            fill="url(#fillReceitas)"
          />
          <Area
            type="monotone"
            dataKey="despesas"
            stroke="#6B6B66"
            strokeWidth={1.5}
            fill="url(#fillDespesas)"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
