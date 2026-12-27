// src/pages/AITools/AITools.tsx

import { Link } from "react-router-dom";
import {
  Wand2,
  // Scissors,
  ShieldCheck,
  Sparkles,
  ArrowRight,
} from "lucide-react";

export default function AITools() {
  return (
    <div className="mx-auto max-w-5xl space-y-6 bg-gray-50 p-4 sm:p-6">
      {/* Header */}
      <header>
        <div className="flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-emerald-600" />
          <span className="text-xs font-semibold uppercase tracking-wider text-emerald-700">
            Productivity
          </span>
        </div>

        <h1 className="mt-2 text-xl font-semibold text-gray-900 sm:text-2xl">
          AI Tools
        </h1>

        <p className="mt-1 text-sm text-gray-500">
          Enhance your workflow with smart product and image utilities.
        </p>
      </header>

      {/* Information */}
      <section className="border border-gray-200 bg-white p-4 sm:p-5">
        <div className="flex items-start gap-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center bg-emerald-50 text-emerald-600">
            <ShieldCheck className="h-5 w-5" />
          </div>

          <div className="min-w-0">
            <h2 className="text-sm font-semibold text-gray-900">
              How These AI Tools Work
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-gray-500">
              Tools use browser-side processing or secure backend services,
              depending on the functionality.
            </p>
          </div>
        </div>

        <ul className="mt-4 grid gap-2 border-t border-gray-100 pt-4 text-sm text-gray-600 sm:grid-cols-2">
          <li className="flex items-start gap-2">
            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" />
            Client-side processing or secure server proxy.
          </li>
          <li className="flex items-start gap-2">
            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" />
            No external API keys required for description generation.
          </li>
          <li className="flex items-start gap-2">
            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" />
            Background removal through your backend and remove.bg.
          </li>
          <li className="flex items-start gap-2">
            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" />
            Designed for desktop and mobile usage.
          </li>
        </ul>

        <p className="mt-4 border-t border-gray-100 pt-3 text-xs text-gray-400">
          Note: Data handling depends on the tool. Background removal sends
          images through your backend service.
        </p>
      </section>

      {/* Tools */}
      <section>
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-base font-semibold text-gray-900">
            Available Tools
          </h2>
          <span className="text-xs text-gray-500">tools</span>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {/* Product Description */}
          <article className="flex flex-col border border-gray-200 bg-white p-5 transition-colors hover:border-emerald-200">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center bg-emerald-50 text-emerald-600">
                <Wand2 className="h-5 w-5" />
              </div>

              <div className="min-w-0">
                <h3 className="text-sm font-semibold text-gray-900">
                  Product Description Generator
                </h3>
                <p className="mt-0.5 text-xs text-emerald-700">
                  Content generation
                </p>
              </div>
            </div>

            <p className="mt-4 flex-1 text-sm leading-relaxed text-gray-500">
              Generate SEO-friendly product descriptions, bullet points, and
              keyword sets to improve your product listings.
            </p>

            <div className="mt-5 border-t border-gray-100 pt-4">
              <Link
                to="/dashboard/ai-tools/description"
                className="inline-flex w-full items-center justify-center gap-2 bg-gray-900 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-gray-800"
              >
                Open Tool
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </article>

          {/* Background Remover */}
          {/* <article className="flex flex-col border border-gray-200 bg-white p-5 transition-colors hover:border-emerald-200">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center bg-violet-50 text-violet-600">
                <Scissors className="h-5 w-5" />
              </div>

              <div className="min-w-0">
                <h3 className="text-sm font-semibold text-gray-900">
                  Background Remover
                </h3>
                <p className="mt-0.5 text-xs text-violet-700">
                  Image processing
                </p>
              </div>
            </div>

            <p className="mt-4 flex-1 text-sm leading-relaxed text-gray-500">
              Remove image backgrounds using AI-powered remove.bg processing
              through your backend proxy.
            </p>

            <div className="mt-5 border-t border-gray-100 pt-4">
              <Link
                to="/dashboard/ai-tools/remove-bg"
                className="inline-flex w-full items-center justify-center gap-2 bg-gray-900 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-gray-800"
              >
                Open Tool
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </article> */}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-200 pt-4 text-center text-xs text-gray-400">
        AZ Shop Admin · Productivity Tools
      </footer>
    </div>
  );
}
