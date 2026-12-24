//////// responsive
import type { Category } from "@/types/product";

type Props = {
  name: string;
  setName: (v: string) => void;

  category: string;
  setCategory: (v: string) => void;

  subcategory: string;
  setSubcategory: (v: string) => void;

  description: string;
  setDescription: (v: string) => void;

  categories: Category[];
};

type CategoryWithMeta = Category & {
  subcategories?: Category[];
  isSub?: boolean;
  parent?: string | { _id: string } | null;
};

export default function ProductBasicInfo({
  name,
  setName,
  category,
  setCategory,
  subcategory,
  setSubcategory,
  description,
  setDescription,
  categories,
}: Props) {
  const selectedCategory =
    (categories as CategoryWithMeta[]).find((c) => c._id === category) || null;

  // CASE 1: nested subcategories on category
  const nestedSubcats =
    (selectedCategory as CategoryWithMeta | null)?.subcategories &&
    Array.isArray((selectedCategory as CategoryWithMeta).subcategories)
      ? (selectedCategory as CategoryWithMeta).subcategories!
      : [];

  // CASE 2: flat list with isSub + parent
  const flatSubcats =
    selectedCategory && nestedSubcats.length === 0
      ? (categories as CategoryWithMeta[]).filter((c) => {
          return (
            c.isSub === true &&
            c.parent &&
            String(c.parent) === String(selectedCategory._id)
          );
        })
      : [];

  const subcategoriesToShow = nestedSubcats.length
    ? nestedSubcats
    : flatSubcats;

  return (
    <section className="overflow-hidden rounded-md border border-border bg-white">
      {/* Header */}
      <div className="border-b border-border px-4 py-3 sm:px-5">
        <h3 className="text-sm font-semibold text-foreground sm:text-base">
          Product Information
        </h3>
        <p className="mt-0.5 text-xs text-muted-foreground sm:text-[13px]">
          Start with the basics. You can refine details later.
        </p>
      </div>

      {/* Content */}
      <div className="space-y-4 px-4 py-4 sm:px-5 sm:py-5">
        {/* Name + Category */}
        <div className="grid gap-4 sm:grid-cols-2 sm:gap-5">
          {/* Product name */}
          <div>
            <label className="mb-1.5 block text-xs font-medium text-foreground sm:text-sm">
              Product Name <span className="text-red-600">*</span>
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="h-9 w-full rounded-md border border-input bg-white px-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-brand-sky focus:ring-2 focus:ring-brand-sky/15"
              placeholder="e.g. Wireless Bluetooth Headphones"
            />
          </div>

          {/* Category */}
          <div>
            <label className="mb-1.5 block text-xs font-medium text-foreground sm:text-sm">
              Category <span className="text-red-600">*</span>
            </label>
            <select
              value={category}
              onChange={(e) => {
                setCategory(e.target.value);
                setSubcategory("");
              }}
              required
              className="h-9 w-full rounded-md border border-input bg-white px-3 text-sm text-foreground outline-none transition-colors focus:border-brand-sky focus:ring-2 focus:ring-brand-sky/15"
            >
              <option value="">Choose Category</option>
              {(categories as CategoryWithMeta[])
                .filter((c) => c.isSub === false || c.isSub === undefined)
                .map((c) => (
                  <option key={c._id} value={c._id}>
                    {c.name}
                  </option>
                ))}
            </select>
          </div>
        </div>

        {/* Subcategory */}
        {selectedCategory && subcategoriesToShow.length > 0 && (
          <div>
            <label className="mb-1.5 block text-xs font-medium text-foreground sm:text-sm">
              Subcategory
            </label>
            <select
              value={subcategory}
              onChange={(e) => setSubcategory(e.target.value)}
              className="h-9 w-full rounded-md border border-input bg-white px-3 text-sm text-foreground outline-none transition-colors focus:border-brand-sky focus:ring-2 focus:ring-brand-sky/15"
            >
              <option value="">Choose Subcategory</option>
              {subcategoriesToShow.map((s) => (
                <option key={s._id} value={s._id}>
                  {s.name}
                </option>
              ))}
            </select>
          </div>
        )}

        {/* Description */}
        <div>
          <label className="mb-1.5 block text-xs font-medium text-foreground sm:text-sm">
            Description
          </label>
          <textarea
            rows={4}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full resize-none rounded-md border border-input bg-white px-3 py-2.5 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-brand-sky focus:ring-2 focus:ring-brand-sky/15"
            placeholder="Short description about the product, key features, material, use cases…"
          />
        </div>
      </div>
    </section>
  );
}
