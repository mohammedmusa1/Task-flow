import { Link } from "react-router-dom";
import { ArrowRight, Calendar } from "lucide-react";
import { PriorityBadge, StatusBadge } from "../common/Badge";
import { formatDate, isTaskOverdue } from "../../utils/formatters";

export default function UpcomingTasks({ tasks = [] }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-card">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h2 className="text-base font-semibold text-slate-900">
            Upcoming & Active Focus
          </h2>
          <p className="text-xs text-slate-500">
            Open tasks prioritized by nearest deadline
          </p>
        </div>

        <Link
          to="/tasks"
          className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 hover:text-indigo-700"
        >
          View all
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      {tasks.length === 0 ? (
        <p className="py-10 text-center text-xs text-slate-400">
          No pending tasks right now.
        </p>
      ) : (
        <ul className="space-y-2.5">
          {tasks.map((task) => {
            const overdue = isTaskOverdue(task);
            return (
              <li
                key={task._id}
                className="flex flex-col gap-2 rounded-xl border border-slate-100 bg-slate-50/60 p-3 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-slate-900">
                    {task.title}
                  </p>
                  <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-slate-500">
                    <span
                      className={`inline-flex items-center gap-1 font-medium ${
                        overdue ? "text-rose-600" : "text-slate-500"
                      }`}
                    >
                      <Calendar className="h-3 w-3" />
                      {overdue ? "Overdue · " : ""}
                      {formatDate(task.dueDate)}
                    </span>
                    <span>&middot;</span>
                    <span>{task.category || "General"}</span>
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  <PriorityBadge priority={task.priority} />
                  <StatusBadge status={task.status} />
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
