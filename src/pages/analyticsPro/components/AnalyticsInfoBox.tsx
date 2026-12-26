// src/components/analytics/AnalyticsInfoAccordion.tsx

import { useState } from "react";
import { ChevronDown, Info } from "lucide-react";

export default function AnalyticsInfoAccordion() {
  const [open, setOpen] = useState(false);

  return (
    <div className="max-w-4xl">
      <button
        onClick={() => setOpen(!open)}
        className="inline-flex items-center gap-2 py-1 text-sm text-gray-600 transition-colors hover:text-gray-900"
      >
        <Info className="size-4 shrink-0 text-sky-600" />
        <span className="font-medium">Understanding Profit & Margin</span>
        <ChevronDown
          className={`size-4 text-gray-400 transition-transform duration-200 ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      <div
        className={`overflow-hidden transition-all duration-300 ${
          open ? "max-h-[1500px] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="space-y-5 pb-3 pt-4 text-sm">
          <section className="space-y-1.5">
            <h3 className="font-semibold text-gray-800">What is Profit?</h3>
            <p className="leading-relaxed text-gray-600">
              <strong>Profit = Selling Price – Cost Price</strong>
              <br />
              Profit shows how much money your store actually earns after
              product purchase cost.
            </p>

            <p className="text-gray-600">
              Example: Buy for <strong>₹500</strong>, sell for{" "}
              <strong>₹800</strong> → Profit <strong>₹300</strong>.
            </p>
          </section>

          <section className="space-y-1.5">
            <h3 className="font-semibold text-gray-800">
              What is Profit Margin?
            </h3>
            <p className="leading-relaxed text-gray-600">
              <strong>
                Profit Margin (%) = (Profit / Selling Price) × 100
              </strong>
              <br />
              Margin shows what percentage of your selling price becomes profit.
            </p>

            <p className="text-gray-600">
              Example: Profit <strong>₹300</strong> on selling price{" "}
              <strong>₹800</strong> → Margin <strong>37.5%</strong>.
            </p>
          </section>

          <section className="space-y-2">
            <h3 className="font-semibold text-gray-800">Profit vs Margin</h3>

            <div className="overflow-x-auto">
              <table className="w-full max-w-2xl border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-gray-200 text-xs text-gray-500">
                    <th className="py-2 pr-4 font-medium">Term</th>
                    <th className="py-2 pr-4 font-medium">Meaning</th>
                    <th className="py-2 font-medium">Why It Matters</th>
                  </tr>
                </thead>
                <tbody className="text-gray-600">
                  <tr className="border-b border-gray-100">
                    <td className="py-2 pr-4 font-medium text-gray-800">
                      Profit
                    </td>
                    <td className="py-2 pr-4">Money earned after cost</td>
                    <td className="py-2">Shows actual income</td>
                  </tr>
                  <tr>
                    <td className="py-2 pr-4 font-medium text-gray-800">
                      Margin
                    </td>
                    <td className="py-2 pr-4">Profit percentage</td>
                    <td className="py-2">Shows pricing health</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <section className="space-y-2">
            <h3 className="font-semibold text-gray-800">Practical Cases</h3>

            <ul className="list-disc space-y-1 pl-5 text-gray-600">
              <li>
                <strong>High profit + High margin</strong> → Best products,
                strong earnings.
              </li>
              <li>
                <strong>High profit + Low margin</strong> → Good rupee earning,
                weak % gain.
              </li>
              <li>
                <strong>Low profit + High margin</strong> → Cheap item with good
                % return.
              </li>
              <li>
                <strong>Low profit + Low margin</strong> → Needs price
                correction ASAP.
              </li>
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}
