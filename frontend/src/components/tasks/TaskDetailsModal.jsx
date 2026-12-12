import { Calendar, Clock, Edit3, Tag, Trash2 } from "lucide-react";
import Modal from "../common/Modal";
import Button from "../common/Button";
import { CategoryBadge, PriorityBadge, StatusBadge } from "../common/Badge";
import { TASK_STATUSES } from "../../utils/constants";
import { formatDate, isTaskOverdue } from "../../utils/formatters";

export default function TaskDetailsModal({
  task,
  isOpen,
  onClose,
  onEdit,
  onDelete,
  onStatusChange,
}) {
  if (!task) return null;
  const overdue = isTaskOverdue(task);

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={task.title}
      subtitle={`Created ${formatDate(task.createdAt, "")}`}
      maxWidth="max-w-xl"
    >
      <div className="space-y-5">
        <div className="flex flex-wrap items-center gap-2">
          <StatusBadge status={task.status} />
          <PriorityBadge priority={task.priority} />
          <CategoryBadge category={task.category} />
          {overdue && (
            <span className="inline-flex items-center rounded-full border border-rose-200 bg-rose-50 px-2.5 py-0.5 text-xs font-medium text-rose-700">
              Overdue
            </span>
          )}
        </div>

        <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
          <h3 className="mb-1.5 text-xs font-semibold uppercase tracking-wide text-slate-500">
            Description
          </h3>
          <p className="whitespace-pre-wrap text-sm leading-relaxed text-slate-700">
            {task.description || "No description provided for this task."}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="flex items-center gap-2.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5">
            <Calendar className="h-4 w-4 text-slate-400" />
            <div>
              <p className="text-[11px] font-medium text-slate-400">Due Date</p>
              <p
                className={`text-xs font-semibold ${
                  overdue ? "text-rose-600" : "text-slate-800"
                }`}
              >
                {formatDate(task.dueDate)}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5">
            <Clock className="h-4 w-4 text-slate-400" />
            <div>
              <p className="text-[11px] font-medium text-slate-400">
                Last Updated
              </p>
              <p className="text-xs font-semibold text-slate-800">
                {formatDate(task.updatedAt)}
              </p>
            </div>
          </div>
        </div>

        {Array.isArray(task.tags) && task.tags.length > 0 && (
          <div>
            <p className="mb-2 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-slate-500">
              <Tag className="h-3.5 w-3.5" />
              Tags
            </p>
            <div className="flex flex-wrap gap-1.5">
              {task.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-600"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </div>
        )}

        <div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
            Quick Status Update
          </p>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {TASK_STATUSES.map((status) => {
              const active = task.status === status;
              return (
                <button
                  key={status}
                  type="button"
                  onClick={() => onStatusChange(task._id, status)}
                  className={`rounded-lg border px-2.5 py-2 text-xs font-medium transition-colors ${
                    active
                      ? "border-indigo-600 bg-indigo-50 text-indigo-700"
                      : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                  }`}
                >
                  {status === "Todo" ? "To Do" : status}
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-slate-100 pt-4">
          <Button
            variant="ghost"
            size="sm"
            className="text-rose-600 hover:bg-rose-50 hover:text-rose-700"
            onClick={() => onDelete(task)}
          >
            <Trash2 className="h-4 w-4" />
            Delete Task
          </Button>

          <div className="flex items-center gap-2">
            <Button variant="secondary" size="sm" onClick={onClose}>
              Close
            </Button>
            <Button size="sm" onClick={() => onEdit(task)}>
              <Edit3 className="h-4 w-4" />
              Edit Task
            </Button>
          </div>
        </div>
      </div>
    </Modal>
  );
}
