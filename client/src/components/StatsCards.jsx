import { motion } from "motion/react";

// Dashboard statistics cards. No free Motion component exists for stats —
// we use only core `motion` + Tailwind. Counter values animate via
// layout-friendly transform/opacity to keep this performant.
export default function StatsCards({ data = [] }) {
  const tones = {
    cyan: "text-devops-accent",
    amber: "text-devops-warning",
    emerald: "text-devops-success",
    violet: "text-violet-400",
  };
  return (
    <div className="col-span-full grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {data.map((s, i) => (
        <motion.div
          key={s.label}
          className="rounded-2xl border border-white/10 bg-devops-panel/80 p-5"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.05, duration: 0.3 }}
        >
          <div className="flex items-baseline justify-between">
            <p className={`text-3xl font-extrabold ${tones[s.tone] || "text-white"}`}>
              {s.value}
              {s.suffix || ""}
            </p>
            <span className="rounded-full bg-white/5 px-2 py-0.5 text-xs font-semibold text-slate-300">
              {s.delta}
            </span>
          </div>
          <p className="mt-1 text-sm text-slate-400">{s.label}</p>
        </motion.div>
      ))}
    </div>
  );
}
