import { motion } from "motion/react";

const PRIORITY_BARS = [
  { key: "Critical", color: "bg-rose-500", text: "text-rose-700" },
  { key: "High", color: "bg-amber-500", text: "text-amber-700" },
  { key: "Medium", color: "bg-sky-500", text: "text-sky-700" },
  { key: "Low", color: "bg-slate-400", text: "text-slate-600" },
];

export default function CompletionRing({
  completionPercentage = 0,
  summary = {},
  priorityDistribution = {},
}) {
  const radius = 52;
  const circumference = 2 * Math.PI * radius;
  const strokeOffset =
    circumference - (completionPercentage / 100) * circumference;
  const total = summary.totalTasks || 0;

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-card">
      <h2 className="text-base font-semibold text-slate-900">
        Completion & Priority Mix
      </h2>
      <p className="text-xs text-slate-500">
        Overall completion rate and workload severity
      </p>

      <div className="mt-5 flex items-center gap-6">
        <div className="relative flex h-32 w-32 shrink-0 items-center justify-center">
          <svg className="h-32 w-32 -rotate-90" viewBox="0 0 124 124">
            <circle
              cx="62"
              cy="62"
              r={radius}
              strokeWidth="10"
              className="fill-none stroke-slate-100"
            />
            <motion.circle
              cx="62"
              cy="62"
              r={radius}
              strokeWidth="10"
              strokeLinecap="round"
              strokeDasharray={circumference}
              initial={{ strokeDashoffset: circumference }}
              animate={{ strokeDashoffset: strokeOffset }}
              transition={{ duration: 0.7, ease: "easeOut" }}
              className="fill-none stroke-indigo-600"
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-2xl font-bold text-slate-900">
              {completionPercentage}%
            </span>
            <span className="text-[11px] font-medium text-slate-400">
              Completed
            </span>
          </div>
        </div>

        <div className="flex-1 space-y-2.5">
          {PRIORITY_BARS.map((item) => {
            const count = priorityDistribution[item.key] || 0;
            const ratio = total > 0 ? count / total : 0;

            return (
              <div key={item.key}>
                <div className="mb-1 flex items-center justify-between text-xs">
                  <span className="font-medium text-slate-600">{item.key}</span>
                  <span className={`font-semibold ${item.text}`}>{count}</span>
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
                  <motion.div
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: ratio }}
                    transition={{ duration: 0.45, ease: "easeOut" }}
                    style={{ transformOrigin: "left" }}
                    className={`h-full w-full rounded-full ${item.color}`}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
