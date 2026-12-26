// Mobile
import type { ProductBrief } from "@/types/product";
import ActionButtons from "./ActionButtons";

interface Props {
  product: ProductBrief;
  onEdit: (id: string) => void;
  onToggleStock: () => void;
  onArchive: () => void;
  onRestore: () => void;
  onPermanentDelete: () => void;
}

export default function ProductCard({ product, ...actions }: Props) {
  return (
    <div className="mt-2">
      <div className="overflow-hidden border border-gray-200 bg-white">
        <div className="p-3">
          <div className="flex min-w-0 gap-3">
            <img
              src={product.imageUrl}
              alt=""
              className="size-20 shrink-0 border border-gray-200 bg-gray-50 object-cover"
            />

            <div className="min-w-0 flex-1">
              <h3
                className="max-w-full truncate text-sm font-semibold text-gray-900"
                title={product.name}
              >
                {product.name}
              </h3>

              <div className="mt-1 flex min-w-0 flex-col items-start gap-1">
                <span className="max-w-full truncate text-xs font-medium text-gray-700">
                  {product.category?.name}
                </span>

                {product.subcategory?.name && (
                  <span className="max-w-full truncate border border-gray-200 bg-gray-50 px-2 py-0.5 text-[11px] text-gray-600">
                    {product.subcategory.name}
                  </span>
                )}
              </div>

              <div className="mt-2">
                <span className="text-lg font-semibold tabular-nums text-gray-900">
                  ₹{product.price.toLocaleString()}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-200 bg-gray-50 p-3">
          <ActionButtons product={product} {...actions} />
        </div>
      </div>
    </div>
  );
}
