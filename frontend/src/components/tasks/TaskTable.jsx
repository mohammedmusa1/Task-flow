import { motion, AnimatePresence } from "motion/react";
import { Calendar, Edit3, Eye, Trash2 } from "lucide-react";
import { CategoryBadge, PriorityBadge } from "../common/Badge";
import { TASK_STATUSES } from "../../utils/constants";
import { formatDate, isTaskOverdue } from "../../utils/formatters";

export default function TaskTable({
  tasks,
  onView,
  onEdit,
  onDelete,
  onStatusChange,
}) {
  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-card">
      {/* Desktop table */}
      <div className="hidden overflow-x-auto md:block">
        <table className="w-full border-collapse text-left">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50/80 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
              <th className="px-5 py-3.5">Task</th>
              <th className="px-4 py-3.5">Category</th>
              <th className="px-4 py-3.5">Priority</th>
              <th className="px-4 py-3.5">Status</th>
              <th className="px-4 py-3.5">Due Date</th>
              <th className="px-5 py-3.5 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-sm">
            <AnimatePresence initial={false}>
              {tasks.map((task) => {
                const overdue = isTaskOverdue(task);
                return (
                  <motion.tr
                    key={task._id}
                    layout
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.15 }}
                    className="group transition-colors hover:bg-slate-50/70"
                  >
                    <td className="max-w-xs px-5 py-3.5">
                      <button
                        type="button"
                        onClick={() => onView(task)}
                        className="text-left font-medium text-slate-900 hover:text-indigo-600"
                      >
                        {task.title}
                      </button>
                      {task.description && (
                        <p className="mt-0.5 truncate text-xs text-slate-500">
                          {task.description}
                        </p>
                      )}
                    </td>

                    <td className="px-4 py-3.5">
                      <CategoryBadge category={task.category} />
                    </td>

                    <td className="px-4 py-3.5">
                      <PriorityBadge priority={task.priority} />
                    </td>

                    <td className="px-4 py-3.5">
                      <select
                        aria-label={`Change status for ${task.title}`}
                        value={task.status}
                        onChange={(e) =>
                          onStatusChange(task._id, e.target.value)
                        }
                        className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                      >
                        {TASK_STATUSES.map((status) => (
                          <option key={status} value={status}>
                            {status === "Todo" ? "To Do" : status}
                          </option>
                        ))}
                      </select>
                    </td>

                    <td className="whitespace-nowrap px-4 py-3.5 text-xs">
                      <span
                        className={`inline-flex items-center gap-1.5 font-medium ${
                          overdue ? "text-rose-600" : "text-slate-600"
                        }`}
                      >
                        <Calendar className="h-3.5 w-3.5" />
                        {formatDate(task.dueDate, "—")}
                      </span>
                    </td>

                    <td className="whitespace-nowrap px-5 py-3.5 text-right">
                      <div className="inline-flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => onView(task)}
                          title="View details"
                          aria-label={`View ${task.title}`}
                          className="rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700"
                        >
                          <Eye className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => onEdit(task)}
                          title="Edit task"
                          aria-label={`Edit ${task.title}`}
                          className="rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-indigo-50 hover:text-indigo-600"
                        >
                          <Edit3 className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => onDelete(task)}
                          title="Delete task"
                          aria-label={`Delete ${task.title}`}
                          className="rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-rose-50 hover:text-rose-600"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </motion.tr>
                );
              })}
            </AnimatePresence>
          </tbody>
        </table>
      </div>

      {/* Mobile card list */}
      <div className="divide-y divide-slate-100 md:hidden">
        {tasks.map((task) => {
          const overdue = isTaskOverdue(task);
          return (
            <div key={task._id} className="space-y-3 p-4">
              <div className="flex items-start justify-between gap-2">
                <button
                  type="button"
                  onClick={() => onView(task)}
                  className="text-left text-sm font-semibold text-slate-900"
                >
                  {task.title}
                </button>
                <PriorityBadge priority={task.priority} />
              </div>

              {task.description && (
                <p className="line-clamp-2 text-xs text-slate-500">
                  {task.description}
                </p>
              )}

              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <CategoryBadge category={task.category} />
                  <span
                    className={`inline-flex items-center gap-1 text-xs font-medium ${
                      overdue ? "text-rose-600" : "text-slate-500"
                    }`}
                  >
                    <Calendar className="h-3 w-3" />
                    {formatDate(task.dueDate, "No date")}
                  </span>
                </div>

                <select
                  aria-label={`Status for ${task.title}`}
                  value={task.status}
                  onChange={(e) => onStatusChange(task._id, e.target.value)}
                  className="rounded-lg border border-slate-200 bg-white px-2 py-1 text-xs font-medium text-slate-700"
                >
                  {TASK_STATUSES.map((status) => (
                    <option key={status} value={status}>
                      {status === "Todo" ? "To Do" : status}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex items-center justify-end gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => onView(task)}
                  className="rounded-lg border border-slate-200 px-2.5 py-1 text-xs font-medium text-slate-600"
                >
                  View
                </button>
                <button
                  type="button"
                  onClick={() => onEdit(task)}
                  className="rounded-lg border border-slate-200 px-2.5 py-1 text-xs font-medium text-indigo-600"
                >
                  Edit
                </button>
                <button
                  type="button"
                  onClick={() => onDelete(task)}
                  className="rounded-lg border border-rose-200 px-2.5 py-1 text-xs font-medium text-rose-600"
                >
                  Delete
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
