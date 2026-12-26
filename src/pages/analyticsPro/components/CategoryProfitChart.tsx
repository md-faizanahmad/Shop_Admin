import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";
import { ChartPie } from "lucide-react";

import type { Product } from "@/types/analytics";
import { formatINR } from "@/helpers/format";

const COLORS = [
  "#3b82f6",
  "#0ea5e9",
  "#10b981",
  "#f59e0b",
  "#ef4444",
  "#8b5cf6",
];

interface Props {
  products: Product[];
}

export default function CategoryProfitChart({ products }: Props) {
  // Aggregate profit per category
  const categoryProfit = products.reduce(
    (acc, p) => {
      const category = p.category || "Uncategorized";
      const profitPerUnit = p.price - p.costPrice;
      const subtotal = profitPerUnit * p.stock;

      acc[category] = (acc[category] || 0) + subtotal;
      return acc;
    },
    {} as Record<string, number>,
  );

  const pieData = Object.entries(categoryProfit)
    .map(([name, value]) => ({ name, value }))
    .sort((a, b) => b.value - a.value)
    .slice(0, 6);

  return (
    <div className="p-6 cursor-pointer">
      <h2 className="text-sm font-bold mb-5 flex items-center gap-2">
        <ChartPie className="size-5 shrink-0 text-sky-600" />
        Profit by Category
      </h2>

      {pieData.length > 0 ? (
        <ResponsiveContainer width="100%" height={340}>
          <PieChart>
            <Pie
              data={pieData}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={110}
              paddingAngle={5}
              cursor="pointer"
              dataKey="value"
              label={({ name }) => name}
            >
              {pieData.map((_, i) => (
                <Cell key={i} fill={COLORS[i % COLORS.length]} />
              ))}
            </Pie>

            <Tooltip formatter={(v: number) => formatINR(v)} />
          </PieChart>
        </ResponsiveContainer>
      ) : (
        <div className="flex h-[340px] flex-col items-center justify-center text-center">
          <div className="mb-3 flex size-11 items-center justify-center rounded-full bg-sky-50">
            <ChartPie className="size-5 text-sky-600" />
          </div>

          <p className="text-sm font-medium text-gray-700">
            No category profit data yet
          </p>
          <p className="mt-1 max-w-xs text-xs leading-relaxed text-gray-500">
            Category-wise profit breakdown will appear here once product data is
            available.
          </p>
        </div>
      )}
    </div>
  );
}
