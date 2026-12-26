// src/components/analytics/TopProfitableList.tsx

import { ChartNoAxesCombined, Trophy } from "lucide-react";
import { formatINR } from "@/helpers/format";
import type { TopProfitableProduct } from "@/types/analytics";

interface Props {
  products: TopProfitableProduct[];
}

export default function TopProfitableList({ products }: Props) {
  const list = products.slice(0, 5);

  return (
    <div className=" p-4 sm:p-5">
      <h2 className="mb-5 flex items-center gap-2 text-sm font-semibold text-gray-900">
        <Trophy className="size-4 shrink-0 text-amber-500" />
        Top 5 Most Profitable Products
      </h2>

      {list.length > 0 ? (
        <div className="space-y-2">
          {list.map((p, index) => (
            <div
              key={p._id}
              className="flex items-center justify-between gap-3 border border-gray-100 bg-gray-50/70 p-3 transition-colors hover:bg-gray-50"
            >
              <div className="flex min-w-0 items-center gap-3">
                <div className="flex size-8 shrink-0 items-center justify-center bg-sky-50 text-sm font-semibold text-sky-700">
                  {index + 1}
                </div>

                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-gray-900">
                    {p.name}
                  </p>
                  <p className="mt-0.5 text-xs text-gray-500">
                    {p.unitsSold} units sold
                  </p>
                </div>
              </div>

              <div className="shrink-0 text-right">
                <p className="text-sm font-semibold tabular-nums text-emerald-600">
                  {formatINR(p.profit)}
                </p>
                <p className="mt-0.5 text-xs text-gray-500">
                  {p.margin.toFixed(1)}% margin
                </p>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="flex min-h-[150px] flex-col items-center justify-center text-center">
          <div className="mb-2.5 flex size-9 items-center justify-center bg-sky-50">
            <ChartNoAxesCombined className="size-[26px] text-red-600" />
          </div>

          <p className="text-xs font-semibold text-gray-700">
            No profitable products yet
          </p>
          <p className="mt-1 max-w-xs text-[11px] text-gray-500">
            Products with recorded sales and profit will appear here.
          </p>
        </div>
      )}
    </div>
  );
}
