// src/components/analytics/MoversSection.tsx

import InsightCard from "./InsightCard";
import type { Product } from "@/types/analytics";
import { Zap, Clock, Skull, AlertTriangle } from "lucide-react";

interface Props {
  fastMovers: number;
  slowMovers: number;
  deadStock: Product[];
  lowStock: Product[];
}

export default function MoversSection({
  fastMovers,
  slowMovers,
  deadStock,
  lowStock,
}: Props) {
  return (
    <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
      <InsightCard
        icon={<Zap className="size-[18px]" strokeWidth={2} />}
        label="Fast Movers"
        value={fastMovers.toString()}
        color="text-yellow-700 bg-yellow-50"
      />

      <InsightCard
        icon={<Clock className="size-[18px]" strokeWidth={2} />}
        label="Slow Movers"
        value={slowMovers.toString()}
        color="text-orange-700 bg-orange-50"
      />

      <InsightCard
        icon={<Skull className="size-[18px]" strokeWidth={2} />}
        label="Dead Stock"
        value={deadStock.length.toString()}
        color="text-red-700 bg-red-50"
      />

      <InsightCard
        icon={<AlertTriangle className="size-[18px]" strokeWidth={2} />}
        label="Low Stock"
        value={lowStock.length.toString()}
        color="text-purple-700 bg-purple-50"
      />
    </div>
  );
}
