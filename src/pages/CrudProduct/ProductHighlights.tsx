import { Plus, Trash2 } from "lucide-react";

type Props = {
  highlights: string[];
  setHighlights: (v: string[]) => void;
};

export default function ProductHighlights({
  highlights,
  setHighlights,
}: Props) {
  // return (
  //   <section className="bg-white rounded-2xl shadow border overflow-hidden">
  //     <div className="bg-emerald-700 text-white px-6 py-4 flex justify-between">
  //       <h3 className="text-xl font-bold">Highlights</h3>
  //       <button
  //         type="button"
  //         onClick={() => setHighlights([...highlights, ""])}
  //         className="flex items-center gap-2 bg-white/20 px-3 py-1 rounded-lg"
  //       >
  //         <Plus className="w-4 h-4" /> Add
  //       </button>
  //     </div>

  //     <div className="p-6 space-y-3">
  //       {highlights.map((h, i) => (
  //         <div key={i} className="flex gap-3">
  //           <input
  //             type="text"
  //             className="flex-1 px-4 py-3 border rounded-xl"
  //             value={h}
  //             onChange={(e) =>
  //               setHighlights(
  //                 highlights.map((v, idx) => (idx === i ? e.target.value : v))
  //               )
  //             }
  //             placeholder="e.g. 48MP Camera"
  //           />

  //           {highlights.length > 1 && (
  //             <button
  //               type="button"
  //               onClick={() =>
  //                 setHighlights(highlights.filter((_, idx) => idx !== i))
  //               }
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

  /// Update Design 26-12-26
  return (
    <section className="overflow-hidden rounded-md border border-border bg-white">
      <div className="flex items-center justify-between border-b border-border px-4 py-3 sm:px-5">
        <div>
          <h3 className="text-sm font-semibold text-foreground">Highlights</h3>
          <p className="mt-0.5 text-xs text-muted-foreground">
            Add key features that make this product stand out.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setHighlights([...highlights, ""])}
          className="flex items-center gap-1.5 rounded-md border border-sky-200 bg-sky-50 px-2.5 py-1.5 text-xs font-medium text-sky-700 transition-colors hover:bg-sky-100"
        >
          <Plus className="size-3.5" />
          Add
        </button>
      </div>

      <div className="space-y-2.5 p-4 sm:p-5">
        {highlights.map((h, i) => (
          <div key={i} className="flex items-center gap-2">
            <input
              type="text"
              className="h-9 min-w-0 flex-1 rounded-md border border-input bg-white px-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-brand-sky focus:ring-2 focus:ring-brand-sky/15"
              value={h}
              onChange={(e) =>
                setHighlights(
                  highlights.map((v, idx) => (idx === i ? e.target.value : v)),
                )
              }
              placeholder="e.g. 48MP Camera"
            />

            {highlights.length > 1 && (
              <button
                type="button"
                onClick={() =>
                  setHighlights(highlights.filter((_, idx) => idx !== i))
                }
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
