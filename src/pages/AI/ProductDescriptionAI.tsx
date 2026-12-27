import { Copy, MagnetIcon, Sparkles } from "lucide-react";
import useProductDescriptionAI from "./hooks/useProductDescriptionAI";

type SectionProps = {
  title: string;
  content: string;
  onCopy: () => void;
};

function Section({ title, content, onCopy }: SectionProps) {
  return (
    <section className="border border-gray-200 bg-white">
      <div className="flex items-center justify-between border-b border-gray-100 px-4 py-3">
        <h4 className="text-sm font-semibold text-gray-800">{title}</h4>

        <button
          type="button"
          onClick={onCopy}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-gray-500 transition hover:text-emerald-700"
        >
          <Copy size={14} />
          Copy
        </button>
      </div>

      <div className="p-4 text-sm leading-6 text-gray-600">{content}</div>
    </section>
  );
}

export default function ProductDescriptionAI() {
  const {
    name,
    setName,
    category,
    setCategory,
    hint,
    setHint,
    tone,
    setTone,
    shortDesc,
    longDesc,
    bullets,
    keywords,
    meta,
    loading,
    handleGenerate,
    handleCopy,
    handleCopyAll,
  } = useProductDescriptionAI();

  const hasOutput = Boolean(shortDesc);

  return (
    <div className="mx-auto max-w-5xl space-y-5">
      {/* Header */}
      <div className="flex flex-col gap-3 border-b border-gray-200 pb-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center bg-emerald-50 text-emerald-700">
            <MagnetIcon size={20} />
          </div>

          <div>
            <h2 className="text-lg font-semibold text-gray-900">
              Product Description Generator
            </h2>
            <p className="mt-0.5 text-sm text-gray-500">
              Generate product descriptions and SEO content.
            </p>
          </div>
        </div>

        <span className="inline-flex w-fit items-center gap-1.5 border border-emerald-100 bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-700">
          <Sparkles size={13} />
          Client-side tool
        </span>
      </div>

      {/* Generator Form */}
      <section className="border border-gray-200 bg-white">
        <div className="border-b border-gray-100 px-4 py-3">
          <h3 className="text-sm font-semibold text-gray-800">
            Product Information
          </h3>
          <p className="mt-1 text-xs text-gray-500">
            Enter product details to generate content.
          </p>
        </div>

        <div className="space-y-4 p-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-gray-700">
                Product Name <span className="text-red-500">*</span>
              </label>

              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter product name"
                className="w-full border border-gray-300 bg-white px-3 py-2 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-medium text-gray-700">
                Category
              </label>

              <input
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                placeholder="e.g. Electronics"
                className="w-full border border-gray-300 bg-white px-3 py-2 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-medium text-gray-700">
                Writing Tone
              </label>

              <select
                value={tone}
                onChange={(e) =>
                  setTone(
                    e.target.value as
                      | "professional"
                      | "friendly"
                      | "concise"
                      | "playful",
                  )
                }
                className="w-full border border-gray-300 bg-white px-3 py-2 text-sm text-gray-800 outline-none transition focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600"
              >
                <option value="professional">Professional</option>
                <option value="friendly">Friendly</option>
                <option value="concise">Concise</option>
                <option value="playful">Playful</option>
              </select>
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-medium text-gray-700">
              Product Features / Keywords
            </label>

            <textarea
              value={hint}
              onChange={(e) => setHint(e.target.value)}
              placeholder="e.g. waterproof, fast charging, lightweight"
              rows={3}
              className="w-full resize-y border border-gray-300 bg-white px-3 py-2 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600"
            />
          </div>

          <div className="flex flex-col gap-3 border-t border-gray-100 pt-4 sm:flex-row sm:items-center">
            <button
              type="button"
              onClick={handleGenerate}
              disabled={loading}
              className="inline-flex items-center justify-center gap-2 bg-gray-900 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-gray-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              <Sparkles size={16} />
              {loading ? "Generating..." : "Generate Description"}
            </button>

            <p className="text-xs text-gray-400">
              Your product content is generated in the browser.
            </p>
          </div>
        </div>
      </section>

      {/* Generated Output */}
      {hasOutput && (
        <section className="space-y-4">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3 className="text-base font-semibold text-gray-900">
                Generated Content
              </h3>
              <p className="mt-1 text-xs text-gray-500">
                Review and copy the generated product content.
              </p>
            </div>

            <button
              type="button"
              onClick={handleCopyAll}
              disabled={!shortDesc && !longDesc}
              className="inline-flex items-center justify-center gap-2 border border-gray-300 bg-white px-3 py-2 text-xs font-medium text-gray-700 transition hover:bg-gray-50 disabled:opacity-50"
            >
              <Copy size={14} />
              Copy All Content
            </button>
          </div>

          <div className="space-y-3">
            <Section
              title="Short Description"
              content={shortDesc}
              onCopy={() => handleCopy(shortDesc)}
            />

            <Section
              title="Long Description"
              content={longDesc}
              onCopy={() => handleCopy(longDesc)}
            />

            {/* Bullet Features */}
            <section className="border border-gray-200 bg-white">
              <div className="flex items-center justify-between border-b border-gray-100 px-4 py-3">
                <h4 className="text-sm font-semibold text-gray-800">
                  Bullet Features
                </h4>

                <button
                  type="button"
                  onClick={() => handleCopy(bullets.join("\n"))}
                  className="text-xs font-medium text-gray-500 transition hover:text-emerald-700"
                >
                  Copy bullets
                </button>
              </div>

              <ul className="space-y-2 p-4">
                {bullets.map((bullet, index) => (
                  <li
                    key={index}
                    className="flex gap-2 text-sm leading-5 text-gray-600"
                  >
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-emerald-600" />
                    {bullet}
                  </li>
                ))}
              </ul>
            </section>

            {/* SEO Content */}
            <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
              <section className="border border-gray-200 bg-white">
                <div className="flex items-center justify-between border-b border-gray-100 px-4 py-3">
                  <h4 className="text-sm font-semibold text-gray-800">
                    SEO Keywords
                  </h4>

                  <button
                    type="button"
                    onClick={() => handleCopy(keywords.join(", "))}
                    className="text-xs font-medium text-gray-500 transition hover:text-emerald-700"
                  >
                    Copy
                  </button>
                </div>

                <div className="flex flex-wrap gap-2 p-4">
                  {keywords.map((keyword, index) => (
                    <span
                      key={index}
                      className="border border-gray-200 bg-gray-50 px-2.5 py-1 text-xs text-gray-600"
                    >
                      {keyword}
                    </span>
                  ))}
                </div>
              </section>

              <section className="border border-gray-200 bg-white">
                <div className="flex items-center justify-between border-b border-gray-100 px-4 py-3">
                  <h4 className="text-sm font-semibold text-gray-800">
                    Meta Description
                  </h4>

                  <button
                    type="button"
                    onClick={() => handleCopy(meta)}
                    className="text-xs font-medium text-gray-500 transition hover:text-emerald-700"
                  >
                    Copy
                  </button>
                </div>

                <div className="p-4">
                  <p className="text-sm leading-6 text-gray-600">{meta}</p>
                  <p className="mt-2 text-right text-xs text-gray-400">
                    {meta.length} / 160 characters
                  </p>
                </div>
              </section>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
