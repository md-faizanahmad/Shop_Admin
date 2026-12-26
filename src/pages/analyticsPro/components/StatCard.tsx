// import type { ReactNode } from "react";

// interface Props {
//   title: string;
//   value: string; // main big number
//   previous?: string; // e.g., "from 70,946"
//   trend?: number; // e.g., 12 or -4.05
//   icon: ReactNode; // icon on the right
//   iconBGolor: string;
// }

// export default function StatCard({
//   title,
//   value,
//   previous,
//   trend,
//   icon,
//   iconBGolor,
// }: Props) {
//   const isPositive = trend !== undefined && trend >= 0;
//   const trendColor = isPositive
//     ? "bg-green-100 text-green-700"
//     : "bg-red-100 text-red-700";
//   const trendIcon = isPositive ? "▲" : "▼";

//   return (
//     <div
//       className="
//         bg-white rounded-2xl border shadow-sm
//         p-6 flex flex-col justify-between
//         transition-all hover:shadow-md
//         min-h-[150px]
//       "
//     >
//       {/* TOP ROW: Text on left, icon on right */}
//       <div className="flex items-start justify-between gap-4">
//         {/* LEFT TEXT BLOCK */}
//         <div className="flex-1 min-w-0">
//           <p className="text-[13px] font-medium text-gray-600">{title}</p>

//           <div className="mt-2 flex items-baseline gap-2 flex-wrap">
//             <p className="text-2xl font-bold text-[#b7231d]">{value}</p>

//             {previous && (
//               <p className="text-sm text-gray-500 whitespace-nowrap">
//                 from {previous}
//               </p>
//             )}
//           </div>
//         </div>

//         {/* RIGHT ICON */}
//         <div
//           className="
//             w-12 h-12 rounded-xl bg-gray-100
//             flex items-center justify-center
//             border border-gray-200
//           "
//           style={{
//             backgroundColor: iconBGolor,
//           }}
//         >
//           <div className="text-white scale-90">{icon}</div>
//         </div>
//       </div>

//       {/* TREND BADGE */}
//       {trend !== undefined && (
//         <div className="mt-4 flex justify-end">
//           <span
//             className={`
//               ${trendColor} px-3 py-1 text-sm rounded-full
//               font-medium flex items-center gap-1
//             `}
//           >
//             <span className="text-xs">{trendIcon}</span>
//             {Math.abs(trend)}%
//           </span>
//         </div>
//       )}
//     </div>
//   );
// }

/////////26-12-2026
import type { ReactNode } from "react";

interface Props {
  title: string;
  value: string;
  previous?: string;
  trend?: number;
  icon: ReactNode;
  iconBGolor: string;
}

export default function StatCard({
  title,
  value,
  previous,
  trend,
  icon,
  iconBGolor,
}: Props) {
  const isPositive = trend !== undefined && trend >= 0;
  const trendColor = isPositive
    ? "bg-green-50 text-green-700"
    : "bg-red-50 text-red-700";
  const trendIcon = isPositive ? "▲" : "▼";

  return (
    <div className="flex min-h-[130px] flex-col justify-between border border-gray-200 bg-white p-4">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <p className="text-xs font-medium text-gray-500">{title}</p>

          <div className="mt-2 flex flex-wrap items-baseline gap-x-2 gap-y-1">
            <p className="text-2xl font-semibold tracking-tight text-[#b7231d]">
              {value}
            </p>

            {previous && (
              <p className="text-xs text-gray-500">from {previous}</p>
            )}
          </div>
        </div>

        <div
          className="flex size-10 shrink-0 items-center justify-center"
          style={{ backgroundColor: iconBGolor }}
        >
          <div className="flex size-5 items-center justify-center text-white [&>svg]:size-5">
            {icon}
          </div>
        </div>
      </div>

      {trend !== undefined && (
        <div className="mt-3 flex justify-end">
          <span
            className={`inline-flex items-center gap-1 px-2 py-1 text-xs font-medium ${trendColor}`}
          >
            <span className="text-[10px]">{trendIcon}</span>
            {Math.abs(trend)}%
          </span>
        </div>
      )}
    </div>
  );
}
