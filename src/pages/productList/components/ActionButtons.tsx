// import { Link } from "react-router-dom";
// import {
//   Eye,
//   Pencil,
//   ToggleLeft,
//   ToggleRight,
//   Trash2,
//   Undo2,
//   Archive,
// } from "lucide-react";
// import type { ProductBrief } from "@/types/product";

// interface Props {
//   product: ProductBrief;
//   onEdit: (id: string) => void;
//   onToggleStock: () => void;
//   onArchive: () => void;
//   onRestore: () => void;
//   onPermanentDelete: () => void;
// }

// export default function ActionButtons({
//   product,
//   onEdit,
//   onToggleStock,
//   onArchive,
//   onRestore,
//   onPermanentDelete,
// }: Props) {
//   return (
//     <>
//       <Link
//         to={`/dashboard/products/view/${product._id}`}
//         className="inline-flex items-center gap-2 px-4 py-2 bg-sky-600 text-white rounded-xl hover:bg-sky-700 transition text-sm font-medium"
//       >
//         <Eye className="w-4 h-4" />
//       </Link>

//       <button
//         title="Edit-Product"
//         onClick={() => onEdit(product._id)}
//         className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition text-sm font-medium"
//       >
//         <Pencil className="w-4 h-4" />
//       </button>

//       <button
//         title="Stock Change"
//         onClick={onToggleStock}
//         className="inline-flex items-center gap-2 px-4 py-2 bg-gray-800 text-white rounded-xl hover:bg-black transition text-sm font-medium"
//       >
//         {product.stock > 0 ? (
//           <ToggleLeft className="w-4 h-4" />
//         ) : (
//           <ToggleRight className="w-4 h-4" />
//         )}
//         {product.stock > 0 ? "Out" : "In Stock"}
//       </button>

//       {product.isArchived ? (
//         <>
//           <button
//             title="Restore-Product"
//             onClick={onRestore}
//             className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-600 text-white rounded-xl hover:bg-emerald-700 transition text-sm font-medium"
//           >
//             <Undo2 className="w-4 h-4" />
//           </button>
//           <button
//             title="Permanent-Product-Delete"
//             onClick={onPermanentDelete}
//             className="inline-flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-xl hover:bg-red-700 transition text-sm font-medium"
//           >
//             <Trash2 className="w-4 h-4" />
//           </button>
//         </>
//       ) : (
//         <button
//           title="Archive-Product"
//           onClick={onArchive}
//           className="inline-flex items-center gap-2 px-4 py-2 bg-orange-600 text-white rounded-xl hover:bg-orange-700 transition text-sm font-medium"
//         >
//           <Archive className="w-4 h-4" />
//         </button>
//       )}
//     </>
//   );
// }

///// responsive for mobile

import { Link } from "react-router-dom";
import {
  Eye,
  Pencil,
  ToggleLeft,
  ToggleRight,
  Trash2,
  Undo2,
  Archive,
} from "lucide-react";
import type { ProductBrief } from "@/types/product";

interface Props {
  product: ProductBrief;
  onEdit: (id: string) => void;
  onToggleStock: () => void;
  onArchive: () => void;
  onRestore: () => void;
  onPermanentDelete: () => void;
}

export default function ActionButtons({
  product,
  onEdit,
  onToggleStock,
  onArchive,
  onRestore,
  onPermanentDelete,
}: Props) {
  const isOut = product.stock <= 0;

  // return (
  //   <div
  //     className="
  //       flex flex-wrap gap-2
  //       md:flex-nowrap md:gap-3
  //     "
  //   >
  //     {/* VIEW */}
  //     <Link
  //       to={`/dashboard/products/view/${product._id}`}
  //       className="
  //         flex items-center gap-1 px-3 py-2 rounded-lg text-white bg-sky-600
  //         hover:bg-sky-700 transition text-xs font-semibold
  //         md:px-4 md:py-2 md:text-sm
  //       "
  //     >
  //       <Eye className="w-4 h-4" />
  //       <span className="hidden md:inline">View</span>
  //     </Link>

  //     {/* EDIT */}
  //     <button
  //       onClick={() => onEdit(product._id)}
  //       className="
  //         flex items-center gap-1 px-3 py-2 rounded-lg text-white bg-blue-600
  //         hover:bg-blue-700 transition text-xs font-semibold
  //         md:px-4 md:py-2 md:text-sm
  //       "
  //     >
  //       <Pencil className="w-4 h-4" />
  //       <span className="hidden md:inline">Edit</span>
  //     </button>

  //     {/* STOCK TOGGLE */}
  //     <button
  //       onClick={onToggleStock}
  //       className="
  //         flex items-center gap-1 px-3 py-2 rounded-lg text-white bg-gray-800
  //         hover:bg-black transition text-xs font-semibold
  //         md:px-4 md:py-2 md:text-sm
  //       "
  //     >
  //       {isOut ? (
  //         <ToggleRight className="w-4 h-4" />
  //       ) : (
  //         <ToggleLeft className="w-4 h-4" />
  //       )}
  //       <span className="hidden md:inline">{isOut ? "In Stock" : "Out"}</span>
  //     </button>

  //     {/* ARCHIVED STATE */}
  //     {product.isArchived ? (
  //       <>
  //         {/* RESTORE */}
  //         <button
  //           onClick={onRestore}
  //           className="
  //             flex items-center gap-1 px-3 py-2 rounded-lg text-white bg-emerald-600
  //             hover:bg-emerald-700 transition text-xs font-semibold
  //             md:px-4 md:py-2 md:text-sm
  //           "
  //         >
  //           <Undo2 className="w-4 h-4" />
  //           <span className="hidden md:inline">Restore</span>
  //         </button>

  //         {/* PERMANENT DELETE */}
  //         <button
  //           onClick={onPermanentDelete}
  //           className="
  //             flex items-center gap-1 px-3 py-2 rounded-lg text-white bg-red-600
  //             hover:bg-red-700 transition text-xs font-semibold
  //             md:px-4 md:py-2 md:text-sm
  //           "
  //         >
  //           <Trash2 className="w-4 h-4" />
  //           <span className="hidden md:inline">Delete</span>
  //         </button>
  //       </>
  //     ) : (
  //       /* ARCHIVE */
  //       <button
  //         onClick={onArchive}
  //         className="
  //           flex items-center gap-1 px-3 py-2 rounded-lg text-white bg-orange-600
  //           hover:bg-orange-700 transition text-xs font-semibold
  //           md:px-4 md:py-2 md:text-sm
  //         "
  //       >
  //         <Archive className="w-4 h-4" />
  //         <span className="hidden md:inline">Archive</span>
  //       </button>
  //     )}
  //   </div>
  // );

  /// Update 26/12/2026
  return (
    <div className="flex flex-wrap items-center gap-1.5 md:flex-nowrap md:justify-center md:gap-2">
      {/* VIEW */}
      <Link
        to={`/dashboard/products/view/${product._id}`}
        title="View product"
        aria-label="View product"
        className="inline-flex size-9 items-center justify-center gap-1.5 border border-sky-200 bg-sky-50 text-sky-700 transition-colors hover:bg-sky-100 md:h-9 md:w-auto md:px-3"
      >
        <Eye className="size-4 shrink-0" />
        <span className="hidden text-xs font-medium md:inline">View</span>
      </Link>

      {/* EDIT */}
      <button
        type="button"
        onClick={() => onEdit(product._id)}
        title="Edit product"
        aria-label="Edit product"
        className="inline-flex size-9 items-center justify-center gap-1.5 border border-blue-200 bg-blue-50 text-blue-700 transition-colors hover:bg-blue-100 md:h-9 md:w-auto md:px-3"
      >
        <Pencil className="size-4 shrink-0" />
        <span className="hidden text-xs font-medium md:inline">Edit</span>
      </button>

      {/* STOCK TOGGLE */}
      <button
        type="button"
        onClick={onToggleStock}
        title={isOut ? "Enable stock" : "Mark as out of stock"}
        aria-label={isOut ? "Enable stock" : "Mark as out of stock"}
        className={`inline-flex h-9 items-center justify-center gap-1.5 border px-2.5 transition-colors md:px-3 ${
          isOut
            ? "border-red-200 bg-red-50 text-red-700 hover:border-red-300 hover:bg-red-100"
            : "border-emerald-200 bg-emerald-50 text-emerald-700 hover:border-emerald-300 hover:bg-emerald-100"
        }`}
      >
        {isOut ? (
          <ToggleRight className="size-4 shrink-0" />
        ) : (
          <ToggleLeft className="size-4 shrink-0" />
        )}

        <span className="text-xs font-semibold">{isOut ? "Outt" : "Inn"}</span>
      </button>

      {product.isArchived ? (
        <>
          {/* RESTORE */}
          <button
            type="button"
            onClick={onRestore}
            title="Restore product"
            aria-label="Restore product"
            className="inline-flex size-9 items-center justify-center gap-1.5 border border-emerald-200 bg-emerald-50 text-emerald-700 transition-colors hover:bg-emerald-100 md:h-9 md:w-auto md:px-3"
          >
            <Undo2 className="size-4 shrink-0" />
            <span className="hidden text-xs font-medium md:inline">
              Restore
            </span>
          </button>

          {/* PERMANENT DELETE */}
          <button
            type="button"
            onClick={onPermanentDelete}
            title="Permanently delete product"
            aria-label="Permanently delete product"
            className="inline-flex size-9 items-center justify-center gap-1.5 border border-red-200 bg-red-50 text-red-700 transition-colors hover:bg-red-100 md:h-9 md:w-auto md:px-3"
          >
            <Trash2 className="size-4 shrink-0" />
            <span className="hidden text-xs font-medium md:inline">Delete</span>
          </button>
        </>
      ) : (
        /* ARCHIVE */
        <button
          type="button"
          onClick={onArchive}
          title="Archive product"
          aria-label="Archive product"
          className="inline-flex size-9 items-center justify-center gap-1.5 border border-orange-200 bg-orange-50 text-orange-700 transition-colors hover:bg-orange-100 md:h-9 md:w-auto md:px-3"
        >
          <Archive className="size-4 shrink-0" />
          <span className="hidden text-xs font-medium md:inline">Archive</span>
        </button>
      )}
    </div>
  );
}
