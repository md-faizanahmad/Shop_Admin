//// update with image
// CategoryForm.tsx
import type { FormEvent } from "react";
import { Plus, X, Save, Edit2, Loader2, Trash2 } from "lucide-react";

interface SubField {
  name: string;
  file?: File | null;
  preview?: string | null;
  existingImage?: string | null;
  _id?: string | null;
}

interface CategoryFormProps {
  mainName: string;
  mainImagePreview: string | null;
  mainExistingImage?: string | null;
  editingMainId: string | null;
  subcategories: SubField[];
  saving: boolean;
  isPending: boolean;
  onMainNameChange: (value: string) => void;
  onMainImageChange: (file?: File | null) => void;
  onRemoveMainImage: () => void;
  onAddSubcategory: () => void;
  onRemoveSubcategory: (index: number) => void;
  onUpdateSubcategory: (index: number, value: string) => void;
  onUpdateSubcategoryFile: (index: number, file?: File | null) => void;
  onRemoveSubcategoryImage?: (index: number) => void;
  onSubmit: (e: FormEvent) => void;
  onCancelEdit: () => void;
}

export default function CategoryForm({
  mainName,
  mainImagePreview,
  mainExistingImage = null,
  editingMainId,
  subcategories,
  saving,
  isPending,
  onMainNameChange,
  onMainImageChange,
  onRemoveMainImage,
  onAddSubcategory,
  onRemoveSubcategory,
  onUpdateSubcategory,
  onUpdateSubcategoryFile,
  onRemoveSubcategoryImage,
  onSubmit,
  onCancelEdit,
}: CategoryFormProps) {
  // return (
  // <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-4 sm:p-6 lg:p-8 h-fit">
  //   <div className="flex flex-col sm:flex-row sm:items-center gap-3 mb-6">
  //     {editingMainId ? (
  //       <Edit2 className="w-6 h-6 text-indigo-600" />
  //     ) : (
  //       <Plus className="w-6 h-6 text-green-600" />
  //     )}
  //     <h2 className="text-xl sm:text-2xl font-semibold text-gray-800">
  //       {editingMainId ? "Edit Category Group" : "Create Category Group"}
  //     </h2>
  //   </div>

  //   <form onSubmit={onSubmit} className="space-y-6">
  //     {/* Main category */}
  //     <div>
  //       <label className="block text-xs sm:text-sm font-semibold text-gray-700 mb-2">
  //         Main Category <span className="text-red-500">*</span>
  //         <span className="text-[11px] sm:text-xs text-gray-500 ml-2">
  //           (letters only)
  //         </span>
  //       </label>
  //       <input
  //         type="text"
  //         value={mainName}
  //         onChange={(e) => onMainNameChange(e.target.value)}
  //         placeholder="e.g., Electronics"
  //         className="w-full px-3 py-2.5 sm:px-4 sm:py-3 text-sm sm:text-base border border-gray-300 rounded-xl focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 outline-none transition"
  //         disabled={saving}
  //       />
  //     </div>

  //     {/* Main image */}
  //     <div>
  //       <label className="block text-xs sm:text-sm font-semibold text-gray-700 mb-2">
  //         Category Image{" "}
  //         <span className="text-[11px] sm:text-xs text-gray-500 ml-2">
  //           (optional)
  //         </span>
  //       </label>

  //       <div className="flex items-center gap-3">
  //         <label
  //           className="inline-flex items-center gap-2 px-3 py-2 border rounded-xl text-sm cursor-pointer hover:bg-gray-50"
  //           aria-hidden
  //         >
  //           <input
  //             type="file"
  //             accept="image/*"
  //             onChange={(e) => {
  //               const f = e.target.files?.[0] ?? null;
  //               onMainImageChange(f ?? null);
  //             }}
  //             className="hidden"
  //             disabled={saving}
  //           />
  //           Upload image
  //         </label>

  //         {(mainImagePreview || mainExistingImage) && (
  //           <div className="flex items-center gap-2">
  //             <img
  //               src={mainImagePreview ?? mainExistingImage ?? undefined}
  //               alt="main preview"
  //               className="w-16 h-16 object-cover rounded-md border"
  //             />
  //             <button
  //               type="button"
  //               onClick={onRemoveMainImage}
  //               className="p-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100"
  //             >
  //               <Trash2 size={16} />
  //             </button>
  //           </div>
  //         )}
  //       </div>
  //     </div>

  //     {/* Subcategories */}
  //     <div>
  //       <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
  //         <label className="text-xs sm:text-sm font-semibold text-gray-700">
  //           Subcategories{" "}
  //           <span className="text-gray-500 font-normal">(optional)</span>
  //         </label>
  //         <button
  //           type="button"
  //           onClick={onAddSubcategory}
  //           className="self-start sm:self-auto inline-flex items-center gap-1.5 text-indigo-600 hover:text-indigo-700 text-xs sm:text-sm font-medium"
  //         >
  //           <Plus size={16} /> Add subcategory
  //         </button>
  //       </div>

  //       <div className="space-y-2.5">
  //         {subcategories.map((sub, i) => (
  //           <div key={i} className="flex gap-2 items-center">
  //             <input
  //               type="text"
  //               value={sub.name}
  //               onChange={(e) => onUpdateSubcategory(i, e.target.value)}
  //               placeholder="e.g., Smartphones"
  //               className="flex-1 px-3 py-2.5 sm:px-4 sm:py-3 text-sm border border-gray-300 rounded-xl focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 outline-none transition"
  //               disabled={saving}
  //             />

  //             {/* Sub image upload */}
  //             <label
  //               className="inline-flex items-center gap-2 px-2 py-2 border rounded-xl text-sm cursor-pointer hover:bg-gray-50"
  //               aria-hidden
  //             >
  //               <input
  //                 type="file"
  //                 accept="image/*"
  //                 onChange={(e) => {
  //                   const f = e.target.files?.[0] ?? null;
  //                   onUpdateSubcategoryFile(i, f ?? null);
  //                 }}
  //                 className="hidden"
  //                 disabled={saving}
  //               />
  //               Upload
  //             </label>

  //             {/* preview: new file or existing image */}
  //             {sub.preview || sub.existingImage ? (
  //               <div className="flex items-center gap-1">
  //                 <img
  //                   src={sub.preview ?? sub.existingImage ?? undefined}
  //                   alt="sub-preview"
  //                   className="w-12 h-12 object-cover rounded-md border"
  //                 />
  //                 {/* remove existing image control */}
  //                 {sub.existingImage && onRemoveSubcategoryImage ? (
  //                   <button
  //                     type="button"
  //                     onClick={() => onRemoveSubcategoryImage(i)}
  //                     className="p-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100"
  //                     title="Remove image"
  //                   >
  //                     <Trash2 size={14} />
  //                   </button>
  //                 ) : null}
  //                 {/* if preview exists (new file), user can also remove by clicking upload -> choose none or we can provide remove */}
  //                 {sub.preview && !sub.existingImage ? (
  //                   <button
  //                     type="button"
  //                     onClick={() => onUpdateSubcategoryFile(i, null)}
  //                     className="p-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100"
  //                     title="Remove selected file"
  //                   >
  //                     <X size={14} />
  //                   </button>
  //                 ) : null}
  //               </div>
  //             ) : null}

  //             {subcategories.length > 1 && (
  //               <button
  //                 type="button"
  //                 onClick={() => onRemoveSubcategory(i)}
  //                 className="p-2 sm:p-2.5 text-red-600 hover:bg-red-50 rounded-xl"
  //                 aria-label="Remove subcategory"
  //                 disabled={saving}
  //               >
  //                 <X size={18} />
  //               </button>
  //             )}
  //           </div>
  //         ))}
  //       </div>
  //     </div>

  //     {/* Actions */}
  //     <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-gray-100">
  //       <button
  //         type="submit"
  //         disabled={saving || isPending}
  //         className="inline-flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 text-white font-semibold px-5 py-2.5 sm:px-7 sm:py-3 rounded-xl text-sm sm:text-base transition"
  //       >
  //         {saving ? (
  //           <Loader2 className="w-4 h-4 animate-spin" />
  //         ) : (
  //           <Save size={18} />
  //         )}
  //         {saving ? "Saving..." : editingMainId ? "Update" : "Create"}
  //       </button>

  //       {editingMainId && (
  //         <button
  //           type="button"
  //           onClick={onCancelEdit}
  //           className="inline-flex items-center justify-center px-5 py-2.5 sm:px-7 sm:py-3 border border-gray-300 rounded-xl text-sm sm:text-base hover:bg-gray-50 transition"
  //         >
  //           Cancel
  //         </button>
  //       )}
  //     </div>
  //   </form>
  // </div>
  // );

  // Update 26-12-26

  return (
    <section className="h-fit rounded-xl border border-gray-200 bg-white">
      <div className="flex items-center gap-3 border-b border-gray-200 px-5 py-4 sm:px-6">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600">
          {editingMainId ? <Edit2 size={18} /> : <Plus size={19} />}
        </div>

        <div className="min-w-0">
          <h2 className="text-base font-semibold text-gray-900">
            {editingMainId ? "Edit category group" : "New category group"}
          </h2>
          <p className="mt-0.5 text-xs text-gray-500">
            {editingMainId
              ? "Update the category and its subcategories."
              : "Create a category and organize its subcategories."}
          </p>
        </div>
      </div>

      <form onSubmit={onSubmit} className="space-y-6 p-5 sm:p-6">
        {/* Main category */}
        <div className="space-y-2">
          <label
            htmlFor="main-category-name"
            className="block text-sm font-medium text-gray-700"
          >
            Main category <span className="text-red-500">*</span>
          </label>

          <input
            id="main-category-name"
            type="text"
            value={mainName}
            onChange={(e) => onMainNameChange(e.target.value)}
            placeholder="e.g. Electronics"
            disabled={saving}
            className="w-full rounded-lg border border-gray-300 bg-white px-3.5 py-2.5 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 hover:border-gray-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 disabled:cursor-not-allowed disabled:bg-gray-50"
          />

          <p className="text-xs text-gray-500">Use letters and spaces only.</p>
        </div>

        {/* Main image */}
        <div className="space-y-2">
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Category image
            </label>
            <p className="mt-0.5 text-xs text-gray-500">
              Optional. Add an image to represent this category.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-gray-300 bg-white px-3.5 py-2.5 text-sm font-medium text-gray-700 transition hover:bg-gray-50 hover:border-gray-400">
              <Plus size={15} />
              Choose image
              <input
                type="file"
                accept="image/*"
                onChange={(e) => {
                  const f = e.target.files?.[0] ?? null;
                  onMainImageChange(f ?? null);
                }}
                className="sr-only"
                disabled={saving}
              />
            </label>

            {(mainImagePreview || mainExistingImage) && (
              <div className="flex items-center gap-2">
                <img
                  src={mainImagePreview ?? mainExistingImage ?? undefined}
                  alt="Main category preview"
                  className="h-14 w-14 rounded-lg border border-gray-200 object-cover"
                />

                <button
                  type="button"
                  onClick={onRemoveMainImage}
                  disabled={saving}
                  aria-label="Remove main category image"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-gray-500 transition hover:bg-red-50 hover:text-red-600 disabled:opacity-50"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Subcategories */}
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Subcategories
              </label>
              <p className="mt-0.5 text-xs text-gray-500">
                Optional. Add items under this category.
              </p>
            </div>

            <button
              type="button"
              onClick={onAddSubcategory}
              disabled={saving}
              className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-2 text-sm font-medium text-indigo-600 transition hover:bg-indigo-50 disabled:opacity-50"
            >
              <Plus size={16} />
              Add subcategory
            </button>
          </div>

          <div className="space-y-3">
            {subcategories.map((sub, i) => (
              <div
                key={i}
                className="rounded-lg border border-gray-200 bg-gray-50/60 p-3"
              >
                <div className="flex min-w-0 items-center gap-2">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-white text-xs font-medium text-gray-500 ring-1 ring-gray-200">
                    {i + 1}
                  </span>

                  <input
                    type="text"
                    value={sub.name}
                    onChange={(e) => onUpdateSubcategory(i, e.target.value)}
                    placeholder="e.g. Smartphones"
                    disabled={saving}
                    aria-label={`Subcategory ${i + 1} name`}
                    className="min-w-0 flex-1 rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 hover:border-gray-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 disabled:cursor-not-allowed disabled:bg-gray-50"
                  />

                  <label
                    className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-lg border border-gray-300 bg-white px-2.5 py-2.5 text-xs font-medium text-gray-600 transition hover:bg-gray-50 hover:text-gray-900"
                    title="Upload subcategory image"
                  >
                    <Plus size={14} />
                    <span className="hidden sm:inline">Image</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => {
                        const f = e.target.files?.[0] ?? null;
                        onUpdateSubcategoryFile(i, f ?? null);
                      }}
                      className="sr-only"
                      disabled={saving}
                    />
                  </label>

                  {subcategories.length > 1 && (
                    <button
                      type="button"
                      onClick={() => onRemoveSubcategory(i)}
                      disabled={saving}
                      aria-label={`Remove subcategory ${i + 1}`}
                      className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-gray-400 transition hover:bg-red-50 hover:text-red-600 disabled:opacity-50"
                    >
                      <X size={17} />
                    </button>
                  )}
                </div>

                {(sub.preview || sub.existingImage) && (
                  <div className="mt-3 flex items-center gap-3 border-t border-gray-200 pt-3">
                    <img
                      src={sub.preview ?? sub.existingImage ?? undefined}
                      alt={`Subcategory ${i + 1} preview`}
                      className="h-11 w-11 rounded-md border border-gray-200 object-cover"
                    />

                    <span className="min-w-0 flex-1 truncate text-xs text-gray-500">
                      {sub.preview ? "Selected image" : "Current image"}
                    </span>

                    {sub.existingImage && onRemoveSubcategoryImage ? (
                      <button
                        type="button"
                        onClick={() => onRemoveSubcategoryImage(i)}
                        disabled={saving}
                        className="text-xs font-medium text-red-600 transition hover:text-red-700 disabled:opacity-50"
                      >
                        Remove
                      </button>
                    ) : null}

                    {sub.preview && !sub.existingImage ? (
                      <button
                        type="button"
                        onClick={() => onUpdateSubcategoryFile(i, null)}
                        disabled={saving}
                        className="text-xs font-medium text-red-600 transition hover:text-red-700 disabled:opacity-50"
                      >
                        Remove
                      </button>
                    ) : null}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-col-reverse gap-2 border-t border-gray-200 pt-5 sm:flex-row sm:justify-end">
          {editingMainId && (
            <button
              type="button"
              onClick={onCancelEdit}
              disabled={saving}
              className="inline-flex items-center justify-center rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm font-medium text-gray-700 transition hover:bg-gray-50 disabled:opacity-50"
            >
              Cancel
            </button>
          )}

          <button
            type="submit"
            disabled={saving || isPending}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {saving ? (
              <Loader2 size={16} className="animate-spin" />
            ) : (
              <Save size={16} />
            )}
            {saving
              ? "Saving..."
              : editingMainId
                ? "Save changes"
                : "Create category"}
          </button>
        </div>
      </form>
    </section>
  );
}
