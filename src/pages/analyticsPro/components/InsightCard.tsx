// src/components/analytics/InsightCard.tsx

export default function InsightCard({
  icon,
  label,
  value,
  color,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  color: string;
}) {
  return (
    <div className="flex min-w-0 items-center gap-3 border border-gray-200 bg-white p-3">
      <div
        className={`flex size-9 shrink-0 items-center justify-center ${color}`}
      >
        <span className="flex size-[18px] items-center justify-center [&>svg]:size-full">
          {icon}
        </span>
      </div>

      <div className="min-w-0">
        <p className="text-lg font-semibold leading-5 tabular-nums text-gray-900">
          {value}
        </p>
        <p className="mt-1 truncate text-xs text-gray-500">{label}</p>
      </div>
    </div>
  );
}
