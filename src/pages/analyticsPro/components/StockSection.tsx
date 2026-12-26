import { Skull, AlertTriangle, CheckCircle, PackageSearch } from "lucide-react";
import type { Product } from "@/types/analytics";
import StatsProductCard from "./StatsProductCard";

interface Props {
  title: string;
  products: Product[];
}

export default function StockSection({ title, products }: Props) {
  const status = products[0]?.stockStatus;

  const styles = {
    dead: {
      bg: "border-red-200",
      icon: <Skull className="size-8 text-red-600" />,
      badge: "bg-red-50 text-red-700",
    },
    low: {
      bg: "border-orange-200",
      icon: <AlertTriangle className="size-8 text-orange-600" />,
      badge: "bg-orange-50 text-orange-700",
    },
    positive: {
      bg: "border-emerald-200",
      icon: <CheckCircle className="size-4 text-emerald-600" />,
      badge: "bg-emerald-50 text-emerald-700",
    },
  };

  const currentStyle = status ? styles[status] : null;

  return (
    <section className={` p-4 sm:p-5 ${currentStyle?.bg ?? "border-gray-200"}`}>
      <div className="mb-4 flex items-center gap-2.5">
        {currentStyle?.icon ?? (
          <PackageSearch className="size-4 text-gray-500" />
        )}

        <h2 className="text-sm font-semibold text-gray-900">
          {title}{" "}
          <span
            className={`ml-auto px-2.5 py-1 text-2x font-semibold tabular-nums ${
              currentStyle?.badge ?? "bg-gray-100 text-gray-600"
            }`}
          >
            {products.length}
          </span>
        </h2>
      </div>

      {products.length > 0 ? (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
          {products.map((p) => (
            <StatsProductCard key={p._id} product={p} />
          ))}
        </div>
      ) : (
        <div className="flex min-h-[130px] flex-col items-center justify-center text-center">
          <PackageSearch className="mb-2 size-6 text-gray-400" />

          <p className="text-xs font-medium text-gray-700">
            No products in this section
          </p>
          <p className="mt-1 text-[11px] text-gray-500">
            Products will appear here when data is available.
          </p>
        </div>
      )}
    </section>
  );
}
