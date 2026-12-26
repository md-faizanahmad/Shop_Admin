import { formatINR } from "@/helpers/format";
import type { Product, StockStatus } from "@/types/analytics";

interface Props {
  product: Product;
}

export default function ProductCard({ product }: Props) {
  const status: StockStatus = product.stockStatus;

  const isDead = status === "dead";
  const isLow = status === "low";

  const totalTiedValue = (product.costPrice ?? product.price) * product.stock;

  const stockColor = isDead
    ? "text-red-600"
    : isLow
      ? "text-amber-600"
      : "text-emerald-600";

  const pulseClass = isDead
    ? "animate-pulse-strong"
    : isLow
      ? "animate-pulse-soft"
      : "";

  const statusColor = isDead
    ? "bg-red-50 text-red-700"
    : isLow
      ? "bg-amber-50 text-amber-700"
      : "bg-emerald-50 text-emerald-700";

  return (
    <div
      className={`border border-gray-200 bg-white p-3 text-center transition-colors hover:bg-gray-50/50 ${pulseClass}`}
    >
      <img
        src={product.imageUrl}
        alt={product.name}
        className="mx-auto mb-3 size-16 border border-gray-100 bg-gray-50 object-cover"
      />

      <p className="line-clamp-2 min-h-9 text-xs font-medium leading-4 text-gray-800">
        {product.name}
      </p>

      <p className={`mt-2 text-xl font-semibold tabular-nums ${stockColor}`}>
        {product.stock}
      </p>

      <span
        className={`mt-1 inline-flex px-2 py-0.5 text-[10px] font-medium capitalize ${statusColor}`}
      >
        {status === "positive" ? "In Stock" : `${status} Stock`}
      </span>

      {isDead && (
        <p className="mt-2 text-[11px] text-gray-500">
          {formatINR(totalTiedValue)} tied
        </p>
      )}
    </div>
  );
}
