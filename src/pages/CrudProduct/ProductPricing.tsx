// type Props = {
//   price: string;
//   setPrice: (v: string) => void;
//   discountPrice: string;
//   setDiscountPrice: (v: string) => void;
//   stock: string;
//   setStock: (v: string) => void;
//   isDiscountInvalid: boolean;
//   savingsAmount: number;
//   savingsPercent: number;
// };

// export default function ProductPricing({
//   price,
//   setPrice,
//   discountPrice,
//   setDiscountPrice,
//   stock,
//   setStock,
//   isDiscountInvalid,
//   savingsAmount,
//   savingsPercent,
// }: Props) {
//   return (
//     <section className="bg-white rounded-2xl shadow border overflow-hidden">
//       <div className="bg-sky-700 text-white px-6 py-4 text-xl font-bold">
//         Pricing
//       </div>

//       <div className="p-6 grid sm:grid-cols-3 gap-5">
//         {/* PRICE */}
//         <div>
//           <label className="block mb-1 font-semibold">Price (₹) *</label>
//           <input
//             type="number"
//             min="0"
//             value={price}
//             onChange={(e) => setPrice(e.target.value)}
//             required
//             className="w-full px-4 py-3 border rounded-xl"
//           />
//         </div>

//         {/* DISCOUNT */}
//         <div>
//           <label className="block mb-1 font-semibold">Discount Price (₹)</label>
//           <input
//             type="number"
//             min="0"
//             value={discountPrice}
//             onChange={(e) => setDiscountPrice(e.target.value)}
//             className="w-full px-4 py-3 border rounded-xl"
//           />

//           {isDiscountInvalid && (
//             <p className="text-red-600 text-sm mt-1">
//               Discount must be lower than price & cannot be negative.
//             </p>
//           )}

//           {!isDiscountInvalid && Number(discountPrice) > 0 && (
//             <p className="text-green-600 text-sm mt-1 font-semibold">
//               You save ₹{savingsAmount} ({savingsPercent}%)
//             </p>
//           )}
//         </div>

//         {/* STOCK */}
//         <div>
//           <label className="block mb-1 font-semibold">Stock *</label>
//           <input
//             type="number"
//             min="0"
//             required
//             value={stock}
//             onChange={(e) => setStock(e.target.value)}
//             className="w-full px-4 py-3 border rounded-xl"
//           />
//         </div>
//       </div>
//     </section>
//   );
// }
///////////////////////////////// update with cost price
type Props = {
  price: string;
  setPrice: (v: string) => void;

  costPrice: string;
  setCostPrice: (v: string) => void;

  discountPrice: string;
  setDiscountPrice: (v: string) => void;

  stock: string;
  setStock: (v: string) => void;

  isDiscountInvalid: boolean;
  savingsAmount: number;
  savingsPercent: number;

  unitProfit: number;
  margin: number;
};

export default function ProductPricing({
  price,
  setPrice,
  costPrice,
  setCostPrice,
  discountPrice,
  setDiscountPrice,
  stock,
  setStock,
  isDiscountInvalid,
  savingsAmount,
  savingsPercent,
  unitProfit,
  margin,
}: Props) {
  return (
    <section className="overflow-hidden rounded-md border border-border bg-white">
      <div className="border-b border-border px-4 py-3 sm:px-5">
        <h3 className="text-sm font-semibold text-foreground sm:text-base">
          Pricing & Cost Details
        </h3>
      </div>

      <div className="grid gap-4 px-4 py-4 sm:grid-cols-2 sm:gap-5 sm:px-5 sm:py-5 lg:grid-cols-4">
        {/* COST PRICE */}
        <div>
          <label className="mb-1.5 block text-xs font-medium text-foreground sm:text-sm">
            Cost Price (₹) <span className="text-red-600">*</span>
          </label>
          <input
            type="number"
            min="0"
            value={costPrice}
            onChange={(e) => setCostPrice(e.target.value)}
            required
            className="h-9 w-full rounded-md border border-input bg-white px-3 text-sm text-foreground outline-none transition-colors focus:border-brand-sky focus:ring-2 focus:ring-brand-sky/15"
          />
          {Number(costPrice) > 0 && (
            <p className="mt-1 text-xs text-muted-foreground">
              Base cost of product
            </p>
          )}
        </div>

        {/* SELLING PRICE */}
        <div>
          <label className="mb-1.5 block text-xs font-medium text-foreground sm:text-sm">
            Selling Price (₹) <span className="text-red-600">*</span>
          </label>
          <input
            type="number"
            min="0"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            required
            className="h-9 w-full rounded-md border border-input bg-white px-3 text-sm text-foreground outline-none transition-colors focus:border-brand-sky focus:ring-2 focus:ring-brand-sky/15"
          />
        </div>

        {/* DISCOUNT PRICE */}
        <div>
          <label className="mb-1.5 block text-xs font-medium text-foreground sm:text-sm">
            Discount Price (₹)
          </label>
          <input
            type="number"
            min="0"
            value={discountPrice}
            onChange={(e) => setDiscountPrice(e.target.value)}
            className="h-9 w-full rounded-md border border-input bg-white px-3 text-sm text-foreground outline-none transition-colors focus:border-brand-sky focus:ring-2 focus:ring-brand-sky/15"
          />

          {isDiscountInvalid && (
            <p className="mt-1 text-xs text-red-600">
              Discount must be lower than price & cannot be negative.
            </p>
          )}

          {!isDiscountInvalid && Number(discountPrice) > 0 && (
            <>
              <p className="mt-1 text-xs font-medium text-green-700">
                Customer saves ₹{savingsAmount} ({savingsPercent}%)
              </p>
            </>
          )}
        </div>

        {/* STOCK */}
        <div>
          <label className="mb-1.5 block text-xs font-medium text-foreground sm:text-sm">
            Stock <span className="text-red-600">*</span>
          </label>
          <input
            type="number"
            min="0"
            required
            value={stock}
            onChange={(e) => setStock(e.target.value)}
            className="h-9 w-full rounded-md border border-input bg-white px-3 text-sm text-foreground outline-none transition-colors focus:border-brand-sky focus:ring-2 focus:ring-brand-sky/15"
          />
        </div>
      </div>

      {/* PROFIT & MARGIN BOX */}
      <div className="px-4 pb-4 sm:px-5 sm:pb-5">
        <div className="rounded-md border border-sky-200 bg-sky-50/60 p-4">
          <h3 className="mb-3 text-sm font-semibold text-sky-900">
            Profit Overview
          </h3>

          <div className="grid grid-cols-2 gap-4 text-center sm:grid-cols-4">
            <div>
              <p className="text-xs text-muted-foreground">Cost Price</p>
              <p className="mt-1 text-base font-semibold text-foreground">
                ₹{costPrice || 0}
              </p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Selling Price</p>
              <p className="mt-1 text-base font-semibold text-foreground">
                ₹{price || 0}
              </p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Unit Profit</p>
              <p className="mt-1 text-base font-semibold text-green-700">
                ₹{unitProfit > 0 ? unitProfit : 0}
              </p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Margin %</p>
              <p className="mt-1 text-base font-semibold text-brand-sky">
                {margin > 0 ? margin : 0}%
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
