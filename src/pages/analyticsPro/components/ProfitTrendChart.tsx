import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import type { MonthlyDataPoint } from "@/types/analytics";
import { formatINR } from "@/helpers/format";
import { Calendar } from "lucide-react";

interface Props {
  data: MonthlyDataPoint[];
}

export default function ProfitTrendChart({ data }: Props) {
  const hasData = data.length > 0;

  return (
    <div className="p-6">
      <h2 className="mb-4 flex items-center gap-2 text-sm font-semibold text-gray-900">
        <Calendar className="size-4 shrink-0 text-sky-600" />
        Profit Trend (12 Months)
      </h2>

      {hasData ? (
        <ResponsiveContainer width="100%" height={340}>
          <LineChart data={data}>
            <CartesianGrid
              strokeDasharray="4 4"
              stroke="#e2e8f0"
              vertical={false}
            />

            <XAxis
              dataKey="month"
              tick={{ fontSize: 13, fill: "#64748b" }}
              padding={{ left: 5, right: 5 }}
              tickLine={false}
              axisLine={{ stroke: "#cbd5e1" }}
            />

            <YAxis
              tick={{ fontSize: 13, fill: "#64748b" }}
              tickLine={false}
              axisLine={false}
            />

            <Tooltip
              formatter={(v: number) => formatINR(v)}
              contentStyle={{
                border: "1px solid #e2e8f0",
                borderRadius: "6px",
                backgroundColor: "#ffffff",
                fontSize: "12px",
                boxShadow: "0 2px 8px rgba(15, 23, 42, 0.08)",
              }}
              labelStyle={{ color: "#334155", fontWeight: 600 }}
            />

            <Line
              type="monotone"
              dataKey="investment"
              stroke="#6366f1"
              strokeWidth={3}
              dot={false}
              activeDot={{ r: 5 }}
              name="Investment"
            />

            <Line
              type="monotone"
              dataKey="revenue"
              stroke="#0ea5e9"
              strokeWidth={3}
              dot={false}
              activeDot={{ r: 5 }}
              name="Revenue"
            />

            <Line
              type="monotone"
              dataKey="profit"
              stroke="#16a34a"
              strokeWidth={4}
              dot={{ r: 5, fill: "#16a34a", strokeWidth: 2, stroke: "#ffffff" }}
              activeDot={{ r: 7 }}
              name="Profit"
            />
          </LineChart>
        </ResponsiveContainer>
      ) : (
        <div className="flex h-[340px] flex-col items-center justify-center text-center">
          <div className="mb-3 flex size-11 items-center justify-center rounded-full bg-sky-50">
            <Calendar className="size-5 text-sky-600" />
          </div>

          <p className="text-sm font-medium text-gray-700">
            No profit trend data yet
          </p>
          <p className="mt-1 max-w-xs text-xs leading-relaxed text-gray-500">
            Monthly investment, revenue, and profit trends will appear here once
            transaction data is available.
          </p>
        </div>
      )}
    </div>
  );
}
