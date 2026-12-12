import { motion } from "motion/react";
import {
  AlertTriangle,
  CheckCircle2,
  Clock,
  Layers,
  ListTodo,
  TrendingUp,
} from "lucide-react";

export default function StatsGrid({ summary }) {
  const {
    totalTasks = 0,
    completedTasks = 0,
    pendingTasks = 0,
    todoTasks = 0,
    reviewTasks = 0,
    inProgressTasks = 0,
    overdueTasks = 0,
    completionPercentage = 0,
  } = summary || {};

  const cards = [
    {
      label: "Total Tasks",
      value: totalTasks,
      helper: "Across all stages",
      icon: Layers,
      iconBg: "bg-indigo-50 text-indigo-600",
    },
    {
      label: "Completed",
      value: completedTasks,
      helper: "Finished deliverables",
      icon: CheckCircle2,
      iconBg: "bg-emerald-50 text-emerald-600",
    },
    {
      label: "Pending",
      value: pendingTasks,
      helper: `${todoTasks} To Do · ${reviewTasks} Review`,
      icon: ListTodo,
      iconBg: "bg-slate-100 text-slate-700",
    },
    {
      label: "In Progress",
      value: inProgressTasks,
      helper: "Actively being worked",
      icon: Clock,
      iconBg: "bg-blue-50 text-blue-600",
    },
    {
      label: "Overdue",
      value: overdueTasks,
      helper: overdueTasks > 0 ? "Needs attention" : "All on schedule",
      icon: AlertTriangle,
      iconBg:
        overdueTasks > 0
          ? "bg-rose-50 text-rose-600"
          : "bg-slate-100 text-slate-500",
      valueColor: overdueTasks > 0 ? "text-rose-600" : "text-slate-900",
    },
    {
      label: "Completion Rate",
      value: `${completionPercentage}%`,
      helper: `${completedTasks} of ${totalTasks} done`,
      icon: TrendingUp,
      iconBg: "bg-violet-50 text-violet-600",
      progress: completionPercentage,
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
      {cards.map((card, index) => {
        const Icon = card.icon;
        return (
          <motion.div
            key={card.label}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.04, duration: 0.24 }}
            whileHover={{ y: -2 }}
            className="rounded-2xl border border-slate-200 bg-white p-4 shadow-card transition-shadow hover:shadow-elevated"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-medium text-slate-500">
                {card.label}
              </span>
              <div
                className={`flex h-8 w-8 items-center justify-center rounded-lg ${card.iconBg}`}
              >
                <Icon className="h-4 w-4" />
              </div>
            </div>

            <p
              className={`mt-3 text-2xl font-bold tracking-tight ${
                card.valueColor || "text-slate-900"
              }`}
            >
              {card.value}
            </p>

            {typeof card.progress === "number" ? (
              <div className="mt-2.5">
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
                  <motion.div
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: card.progress / 100 }}
                    transition={{ duration: 0.5, ease: "easeOut" }}
                    style={{ transformOrigin: "left" }}
                    className="h-full w-full rounded-full bg-violet-600"
                  />
                </div>
              </div>
            ) : (
              <p className="mt-1 truncate text-[11px] text-slate-400">
                {card.helper}
              </p>
            )}
          </motion.div>
        );
      })}
    </div>
  );
}
