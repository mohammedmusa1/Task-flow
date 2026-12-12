import { motion } from "motion/react";
import { useDragControls } from "motion/react";

// Task card. Uses a drag handle (not the whole card) to limit drag trigger
// to a small area — better for performance.
export default function TaskCard({ task, onOpen, onDragStart }) {
  const controls = useDragControls();
  return (
    <motion.li
      layout
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="list-none"
      dragListener={false}
      dragControls={controls}
      onDragStart={() => onDragStart?.(task.id)}
    >
      <div
        className="cursor-grab active:cursor-grabbing touch-none p-4 rounded-xl border border-white/10 bg-white/[0.03] hover:bg-white/[0.06]"
        onPointerDown={(e) => controls.start(e)}
      >
        <div className="flex items-start justify-between gap-2">
          <h3 className="text-sm font-semibold text-white">{task.title}</h3>
          <span
            className={`rounded-full px-2 py-0.5 text-xs font-semibold ${
              task.status === "done"
                ? "bg-emerald-500/15 text-emerald-400"
                : task.status === "in-progress"
                  ? "bg-amber-500/15 text-amber-400"
                  : "bg-cyan-500/15 text-cyan-400"
            }`}
          >
            {task.status}
          </span>
        </div>
        {task.description && (
          <p className="mt-1 text-xs text-slate-400">{task.description}</p>
        )}
        <div className="mt-3 flex items-center justify-between text-xs text-slate-400">
          <span className="uppercase tracking-wide">{task.priority}</span>
          <span>{task.assignee || "Unassigned"}</span>
        </div>
      </div>
    </motion.li>
  );
}
