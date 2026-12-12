import { useState } from "react";
import { motion } from "motion/react";

export default function WeeklyChart({ data = [] }) {
  const [hoveredIdx, setHoveredIdx] = useState(null);

  const maxCount = Math.max(
    1,
    ...data.flatMap((d) => [d.created || 0, d.completed || 0])
  );

  const totalCreated = data.reduce((sum, d) => sum + (d.created || 0), 0);
  const totalCompleted = data.reduce((sum, d) => sum + (d.completed || 0), 0);

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-card">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-base font-semibold text-slate-900">
            Weekly Productivity
          </h2>
          <p className="text-xs text-slate-500">
            Tasks created vs. completed over the last 7 days
          </p>
        </div>

        <div className="flex items-center gap-4 text-xs font-medium">
          <div className="flex items-center gap-1.5 text-slate-600">
            <span className="h-2.5 w-2.5 rounded-sm bg-blue-500" />
            Created ({totalCreated})
          </div>
          <div className="flex items-center gap-1.5 text-slate-600">
            <span className="h-2.5 w-2.5 rounded-sm bg-indigo-600" />
            Completed ({totalCompleted})
          </div>
        </div>
      </div>

      <div className="relative h-52">
        {/* Subtle horizontal gridlines */}
        <div className="pointer-events-none absolute inset-x-0 top-0 bottom-7 flex flex-col justify-between">
          {[0, 1, 2, 3].map((line) => (
            <div key={line} className="w-full border-t border-dashed border-slate-100" />
          ))}
        </div>

        <div className="relative z-10 flex h-full items-end justify-between gap-2 sm:gap-4">
          {data.map((entry, idx) => {
            const createdRatio = (entry.created || 0) / maxCount;
            const completedRatio = (entry.completed || 0) / maxCount;
            const isHovered = hoveredIdx === idx;

            return (
              <div
                key={entry.date}
                onMouseEnter={() => setHoveredIdx(idx)}
                onMouseLeave={() => setHoveredIdx(null)}
                className="relative flex h-full flex-1 flex-col items-center justify-end"
              >
                {isHovered && (
                  <div className="absolute -top-2 z-20 whitespace-nowrap rounded-lg border border-slate-200 bg-slate-900 px-2.5 py-1 text-[11px] font-medium text-white shadow-md">
                    {entry.day}: {entry.created} created, {entry.completed} done
                  </div>
                )}

                <div className="flex h-[calc(100%-28px)] w-full max-w-[44px] items-end justify-center gap-1.5 pb-1">
                  <div className="flex h-full w-3.5 items-end rounded-t-md bg-slate-100/70 sm:w-4">
                    <motion.div
                      initial={{ scaleY: 0 }}
                      animate={{ scaleY: createdRatio }}
                      transition={{
                        duration: 0.45,
                        delay: idx * 0.04,
                        ease: "easeOut",
                      }}
                      style={{ transformOrigin: "bottom" }}
                      className="h-full w-full rounded-t-md bg-blue-500"
                    />
                  </div>
                  <div className="flex h-full w-3.5 items-end rounded-t-md bg-slate-100/70 sm:w-4">
                    <motion.div
                      initial={{ scaleY: 0 }}
                      animate={{ scaleY: completedRatio }}
                      transition={{
                        duration: 0.45,
                        delay: idx * 0.04 + 0.06,
                        ease: "easeOut",
                      }}
                      style={{ transformOrigin: "bottom" }}
                      className="h-full w-full rounded-t-md bg-indigo-600"
                    />
                  </div>
                </div>

                <span className="mt-1.5 text-[11px] font-medium text-slate-500">
                  {entry.day}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
