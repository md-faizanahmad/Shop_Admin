import { Plus, X } from "lucide-react";

type SpecRow = { key: string; value: string };

type Props = {
  specifications: SpecRow[];
  setSpecifications: (v: SpecRow[]) => void;
};

export default function ProductSpecifications({
  specifications,
  setSpecifications,
}: Props) {
  // return (
  //   <section className="bg-white rounded-2xl shadow border overflow-hidden">
  //     <div className="bg-blue-800 text-white px-6 py-4 flex justify-between">
  //       <h3 className="text-xl font-bold">Specifications</h3>
  //       <button
  //         type="button"
  //         onClick={() =>
  //           setSpecifications([...specifications, { key: "", value: "" }])
  //         }
  //         className="flex items-center gap-2 bg-white/20 px-3 py-1 rounded-lg"
  //       >
  //         <Plus className="w-4 h-4" /> Add
  //       </button>
  //     </div>
  //     <div className="p-6 grid sm:grid-cols-2 gap-4">
  //       {specifications.map((spec, i) => (
  //         <div key={i} className="flex gap-3">
  //           <input
  //             type="text"
  //             className="w-full px-4 py-3 border rounded-xl"
  //             value={spec.key}
  //             onChange={(e) =>
  //               setSpecifications(
  //                 specifications.map((s, idx) =>
  //                   idx === i ? { ...s, key: e.target.value } : s
  //                 )
  //               )
  //             }
  //             placeholder="Key (e.g. RAM)"
  //           />
  //           <input
  //             className="w-full px-4 py-3 border rounded-xl"
  //             value={spec.value}
  //             onChange={(e) =>
  //               setSpecifications(
  //                 specifications.map((s, idx) =>
  //                   idx === i ? { ...s, value: e.target.value } : s
  //                 )
  //               )
  //             }
  //             placeholder="Value (e.g. 16GB)"
  //           />
  //           {specifications.length > 1 && (
  //             <button
  //               type="button"
  //               onClick={() =>
  //                 setSpecifications(
  //                   specifications.filter((_, idx) => idx !== i)
  //                 )
  //               }
  //               className="text-red-600 p-2"
  //             >
  //               <X />
  //             </button>
  //           )}
  //         </div>
  //       ))}
  //     </div>
  //   </section>
  // );
  // Update 26-12-26

  return (
    <section className="overflow-hidden rounded-md border border-border bg-white">
      <div className="flex items-center justify-between border-b border-border px-4 py-3 sm:px-5">
        <div>
          <h3 className="text-sm font-semibold text-foreground">
            Specifications
          </h3>
          <p className="mt-0.5 text-xs text-muted-foreground">
            Add product attributes such as RAM, size, material, or color.
          </p>
        </div>

        <button
          type="button"
          onClick={() =>
            setSpecifications([...specifications, { key: "", value: "" }])
          }
          className="flex items-center gap-1.5 rounded-md border border-sky-200 bg-sky-50 px-2.5 py-1.5 text-xs font-medium text-sky-700 transition-colors hover:bg-sky-100"
        >
          <Plus className="size-3.5" />
          Add
        </button>
      </div>

      <div className="grid gap-3 p-4 sm:grid-cols-2 sm:p-5">
        {specifications.map((spec, i) => (
          <div key={i} className="flex min-w-0 items-center gap-2">
            <input
              type="text"
              className="h-9 min-w-0 flex-1 rounded-md border border-input bg-white px-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-brand-sky focus:ring-2 focus:ring-brand-sky/15"
              value={spec.key}
              onChange={(e) =>
                setSpecifications(
                  specifications.map((s, idx) =>
                    idx === i ? { ...s, key: e.target.value } : s,
                  ),
                )
              }
              placeholder="Key (e.g. RAM)"
            />

            <input
              className="h-9 min-w-0 flex-1 rounded-md border border-input bg-white px-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-brand-sky focus:ring-2 focus:ring-brand-sky/15"
              value={spec.value}
              onChange={(e) =>
                setSpecifications(
                  specifications.map((s, idx) =>
                    idx === i ? { ...s, value: e.target.value } : s,
                  ),
                )
              }
              placeholder="Value (e.g. 16GB)"
            />

            {specifications.length > 1 && (
              <button
                type="button"
                onClick={() =>
                  setSpecifications(
                    specifications.filter((_, idx) => idx !== i),
                  )
                }
                className="flex size-8 shrink-0 items-center justify-center rounded-md text-red-600 transition-colors hover:bg-red-50"
              >
                <X className="size-4" />
              </button>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
