// // Desktop
// import type { ProductBrief } from "@/types/product";
// import ActionButtons from "./ActionButtons";

// interface Props {
//   product: ProductBrief;
//   onEdit: (id: string) => void;
//   onToggleStock: () => void;
//   onArchive: () => void;
//   onRestore: () => void;
//   onPermanentDelete: () => void;
// }

// export default function ProductRow({
//   product,
//   onEdit,
//   onToggleStock,
//   onArchive,
//   onRestore,
//   onPermanentDelete,
// }: Props) {
//   return (
//     <tr className="hover:bg-blue-50/30 transition">
//       <td className="px-6 py-5">
//         <div className="flex items-center gap-4">
//           <img
//             src={product.imageUrl}
//             alt=""
//             className="w-16 h-16 rounded-xl object-cover border"
//           />
//           <div>
//             <p className="font-semibold text-lg">{product.name}</p>
//             {product.description && (
//               <p className="text-sm text-gray-600 line-clamp-1">
//                 {product.description}
//               </p>
//             )}
//           </div>
//         </div>
//       </td>
//       <td className="px-6 py-5">{product.category?.name || "—"}</td>

//       <td className="px-6 py-5 text-right font-bold text-xl text-blue-700">
//         ₹{product.price.toLocaleString("en-IN")}
//       </td>
//       <td className="px-6 py-5 text-center">
//         <span
//           className={`px-4 py-2 rounded-full text-sm font-bold ${
//             product.stock === 0
//               ? "bg-red-100 text-red-700"
//               : "bg-emerald-100 text-emerald-700"
//           }`}
//         >
//           {product.stock || "Out"}
//         </span>
//       </td>
//       <td className="px-6 py-5">
//         <div className="flex justify-center gap-2 flex-wrap">
//           <ActionButtons
//             product={product}
//             onEdit={onEdit}
//             onToggleStock={onToggleStock}
//             onArchive={onArchive}
//             onRestore={onRestore}
//             onPermanentDelete={onPermanentDelete}
//           />
//         </div>
//       </td>
//     </tr>
//   );
// }

/////// update with sub-c
// Desktop row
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

export default function ProductRow({
  product,
  onEdit,
  onToggleStock,
  onArchive,
  onRestore,
  onPermanentDelete,
}: Props) {
  const categoryName = product.category?.name || "—";
  const subcategoryName = product.subcategory?.name;

  // return (
  //   <tr className="hover:bg-blue-50/30 transition">
  //     {/* Product + image */}
  //     <td className="px-6 py-5">
  //       <div className="flex items-center gap-4">
  //         <img
  //           src={product.imageUrl}
  //           alt={product.name}
  //           className="w-16 h-16 rounded-xl object-cover border"
  //         />
  //         <div>
  //           <p className="font-semibold text-lg">{product.name}</p>
  //           {product.description && (
  //             <p className="text-sm text-gray-600 line-clamp-1">
  //               {product.description}
  //             </p>
  //           )}
  //         </div>
  //       </div>
  //     </td>

  //     {/* Category + Subcategory */}
  //     <td className="px-6 py-5 align-top">
  //       <div className="flex flex-col gap-1">
  //         <span className="font-medium text-gray-900">{categoryName}</span>
  //         {subcategoryName && (
  //           <span className="text-xs inline-flex max-w-max rounded-full bg-gray-100 px-2 py-0.5 text-gray-700">
  //             {subcategoryName}
  //           </span>
  //         )}
  //       </div>
  //     </td>

  //     {/* Price */}
  //     <td className="px-6 py-5 text-right font-bold text-xl text-blue-700">
  //       ₹{product.price.toLocaleString("en-IN")}
  //     </td>

  //     {/* Stock */}
  //     <td className="px-6 py-5 text-center">
  //       <span
  //         className={`px-4 py-2 rounded-full text-sm font-bold ${
  //           product.stock === 0
  //             ? "bg-red-100 text-red-700"
  //             : "bg-emerald-100 text-emerald-700"
  //         }`}
  //       >
  //         {product.stock || "Out"}
  //       </span>
  //     </td>

  //     {/* Actions */}
  //     <td className="px-6 py-5">
  //       <div className="flex justify-center gap-2 flex-wrap">
  //         <ActionButtons
  //           product={product}
  //           onEdit={onEdit}
  //           onToggleStock={onToggleStock}
  //           onArchive={onArchive}
  //           onRestore={onRestore}
  //           onPermanentDelete={onPermanentDelete}
  //         />
  //       </div>
  //     </td>
  //   </tr>
  // );

  // Update UI 26-12-2026
  return (
    <tr className="transition-colors hover:bg-gray-50/70">
      {/* Product + image */}
      <td className="px-4 py-3">
        <div className="flex min-w-0 items-center gap-3">
          <img
            src={product.imageUrl}
            alt={product.name}
            className="size-12 shrink-0 border border-gray-200 bg-gray-50 object-cover"
          />

          <div className="min-w-0">
            <p
              className="max-w-[180px] truncate text-sm font-medium text-gray-900"
              title={product.name}
            >
              {product.name}
            </p>

            {product.description && (
              <p className="mt-1 line-clamp-1 text-xs text-gray-500">
                {product.description}
              </p>
            )}
          </div>
        </div>
      </td>

      {/* Category + Subcategory */}
      <td className="px-4 py-3 align-middle">
        <div className="flex flex-col items-start gap-1">
          <span className="text-sm font-medium text-gray-800">
            {categoryName}
          </span>

          {subcategoryName && (
            <span className="inline-flex max-w-max border border-gray-200 bg-gray-50 px-2 py-0.5 text-[11px] text-gray-600">
              {subcategoryName}
            </span>
          )}
        </div>
      </td>

      {/* Price */}
      <td className="px-4 py-3 text-right text-sm font-semibold tabular-nums text-gray-900">
        ₹{product.price.toLocaleString("en-IN")}
      </td>

      {/* Stock */}
      <td className="px-4 py-3 text-center">
        <span
          className={`inline-flex min-w-14 items-center justify-center px-2.5 py-1 text-xs font-medium ${
            product.stock === 0
              ? "bg-red-50 text-red-700"
              : "bg-emerald-50 text-emerald-700"
          }`}
        >
          {product.stock || "Out"}
        </span>
      </td>

      {/* Actions */}
      <td className="px-4 py-3">
        <div className="flex flex-wrap justify-center gap-2">
          <ActionButtons
            product={product}
            onEdit={onEdit}
            onToggleStock={onToggleStock}
            onArchive={onArchive}
            onRestore={onRestore}
            onPermanentDelete={onPermanentDelete}
          />
        </div>
      </td>
    </tr>
  );
}
