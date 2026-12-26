import { Plus, Trash2 } from "lucide-react";

type Props = {
  offers: string[];
  setOffers: (v: string[]) => void;
};

export default function ProductOffers({ offers, setOffers }: Props) {
  // return (
  //   <section className="bg-white rounded-2xl shadow border overflow-hidden">
  //     <div className="bg-purple-700 text-white px-6 py-4 flex justify-between">
  //       <h3 className="text-xl font-bold">Offers</h3>
  //       <button
  //         type="button"
  //         onClick={() => setOffers([...offers, ""])}
  //         className="flex items-center gap-2 bg-white/20 px-3 py-1 rounded-lg"
  //       >
  //         <Plus className="w-4 h-4" /> Add
  //       </button>
  //     </div>
  //     <div className="p-6 space-y-3">
  //       {offers.map((offer, i) => (
  //         <div key={i} className="flex gap-3">
  //           <input
  //             type="text"
  //             className="flex-1 px-4 py-3 border rounded-xl"
  //             value={offer}
  //             onChange={(e) =>
  //               setOffers(
  //                 offers.map((o, idx) => (idx === i ? e.target.value : o))
  //               )
  //             }
  //             placeholder="Free Delivery / COD / EMI"
  //           />
  //           {offers.length > 1 && (
  //             <button
  //               type="button"
  //               onClick={() => setOffers(offers.filter((_, idx) => idx !== i))}
  //               className="text-red-600 p-2"
  //             >
  //               <Trash2 />
  //             </button>
  //           )}
  //         </div>
  //       ))}
  //     </div>
  //   </section>
  // );
  /// Update UI 26-12-26

  return (
    <section className="overflow-hidden rounded-md border border-border bg-white">
      <div className="flex items-center justify-between border-b border-border px-4 py-3 sm:px-5">
        <div>
          <h3 className="text-sm font-semibold text-foreground">Offers</h3>
          <p className="mt-0.5 text-xs text-muted-foreground">
            Add available customer benefits and payment options.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setOffers([...offers, ""])}
          className="flex items-center gap-1.5 rounded-md border border-sky-200 bg-sky-50 px-2.5 py-1.5 text-xs font-medium text-sky-700 transition-colors hover:bg-sky-100"
        >
          <Plus className="size-3.5" />
          Add
        </button>
      </div>

      <div className="space-y-2.5 p-4 sm:p-5">
        {offers.map((offer, i) => (
          <div key={i} className="flex items-center gap-2">
            <input
              type="text"
              className="h-9 min-w-0 flex-1 rounded-md border border-input bg-white px-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-brand-sky focus:ring-2 focus:ring-brand-sky/15"
              value={offer}
              onChange={(e) =>
                setOffers(
                  offers.map((o, idx) => (idx === i ? e.target.value : o)),
                )
              }
              placeholder="Free Delivery / COD / EMI"
            />

            {offers.length > 1 && (
              <button
                type="button"
                onClick={() => setOffers(offers.filter((_, idx) => idx !== i))}
                className="flex size-8 shrink-0 items-center justify-center rounded-md text-red-600 transition-colors hover:bg-red-50"
              >
                <Trash2 className="size-4" />
              </button>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
