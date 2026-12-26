import type { Customer } from "@/types/customer";
import { Users, Repeat, TrendingUp } from "lucide-react";

type Props = {
  customers?: Customer[];
};

export default function CustomerStatsNo({ customers = [] }: Props) {
  const total = customers.length;
  const returning = customers.filter((c) => (c.ordersCount ?? 0) > 1).length;
  const repeatRate = total > 0 ? Math.round((returning / total) * 100) : 0;

  const stats = [
    {
      label: "Total Customers",
      value: total.toLocaleString(),
      icon: Users,
    },
    {
      label: "Returning Customers",
      value: returning.toLocaleString(),
      icon: Repeat,
    },
    {
      label: "Repeat Rate",
      value: `${repeatRate}%`,
      icon: TrendingUp,
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-0 divide-y divide-gray-200 border-y border-gray-200 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
      {stats.map(({ label, value, icon: Icon }) => (
        <div
          key={label}
          className="flex items-center justify-between gap-4 px-4 py-4 sm:px-5"
        >
          <div>
            <p className="text-sm font-medium text-gray-500">{label}</p>
            <p className="mt-1 text-2xl font-semibold tabular-nums text-gray-900">
              {value}
            </p>
          </div>

          <Icon
            className="h-5 w-5 shrink-0 text-gray-400"
            strokeWidth={1.7}
            aria-hidden="true"
          />
        </div>
      ))}
    </div>
  );
}
