import { motion } from "motion/react";
import {
  ArrowRight,
  Calendar,
  Edit3,
  GripVertical,
  MoreHorizontal,
  Trash2,
} from "lucide-react";
import { CategoryBadge, PriorityBadge } from "../common/Badge";
import Dropdown from "../common/Dropdown";
import { TASK_STATUSES } from "../../utils/constants";
import { formatDate, isTaskOverdue } from "../../utils/formatters";

export default function KanbanCard({
  task,
  isDragging,
  onDragStart,
  onDragEnd,
  onOpen,
  onEdit,
  onDelete,
  onMoveStatus,
}) {
  const overdue = isTaskOverdue(task);

  return (
    <motion.div
      layout
      layoutId={`kanban-card-${task._id}`}
      initial={{ opacity: 0, y: 8 }}
      animate={{
        opacity: isDragging ? 0.55 : 1,
        scale: isDragging ? 0.98 : 1,
        y: 0,
      }}
      exit={{ opacity: 0, scale: 0.95 }}
      whileHover={{ y: -2 }}
      transition={{ duration: 0.18 }}
      draggable
      onDragStart={(e) => {
        e.dataTransfer.effectAllowed = "move";
        e.dataTransfer.setData("text/plain", task._id);
        onDragStart(task._id);
      }}
      onDragEnd={onDragEnd}
      className={`group cursor-grab active:cursor-grabbing rounded-xl border bg-white p-3.5 shadow-card transition-shadow hover:shadow-elevated ${
        isDragging ? "border-indigo-400 ring-2 ring-indigo-200" : "border-slate-200"
      }`}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-start gap-1.5 min-w-0">
          <GripVertical className="mt-0.5 h-4 w-4 shrink-0 text-slate-300 group-hover:text-slate-400" />
          <button
            type="button"
            onClick={() => onOpen(task)}
            className="text-left text-sm font-semibold text-slate-900 hover:text-indigo-600 line-clamp-2"
          >
            {task.title}
          </button>
        </div>

        <Dropdown
          width="w-44"
          trigger={() => (
            <button
              type="button"
              aria-label={`Actions for ${task.title}`}
              className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
            >
              <MoreHorizontal className="h-4 w-4" />
            </button>
          )}
        >
          <button
            type="button"
            onClick={() => onEdit(task)}
            className="flex w-full items-center gap-2 rounded-lg px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50"
          >
            <Edit3 className="h-3.5 w-3.5 text-slate-400" />
            Edit task
          </button>
          <div className="my-1 border-t border-slate-100" />
          <p className="px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
            Move to
          </p>
          {TASK_STATUSES.filter((s) => s !== task.status).map((targetStatus) => (
            <button
              key={targetStatus}
              type="button"
              onClick={() => onMoveStatus(task._id, targetStatus)}
              className="flex w-full items-center gap-2 rounded-lg px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-indigo-50 hover:text-indigo-700"
            >
              <ArrowRight className="h-3 w-3 text-slate-400" />
              {targetStatus === "Todo" ? "To Do" : targetStatus}
            </button>
          ))}
          <div className="my-1 border-t border-slate-100" />
          <button
            type="button"
            onClick={() => onDelete(task)}
            className="flex w-full items-center gap-2 rounded-lg px-2.5 py-1.5 text-xs font-medium text-rose-600 hover:bg-rose-50"
          >
            <Trash2 className="h-3.5 w-3.5" />
            Delete
          </button>
        </Dropdown>
      </div>

      {task.description && (
        <p className="mt-1.5 pl-5.5 line-clamp-2 text-xs leading-relaxed text-slate-500">
          {task.description}
        </p>
      )}

      <div className="mt-3 flex flex-wrap items-center gap-1.5">
        <PriorityBadge priority={task.priority} />
        <CategoryBadge category={task.category} />
      </div>

      {task.dueDate && (
        <div
          className={`mt-3 flex items-center gap-1.5 border-t border-slate-100 pt-2.5 text-[11px] font-medium ${
            overdue ? "text-rose-600" : "text-slate-500"
          }`}
        >
          <Calendar className="h-3.5 w-3.5" />
          <span>
            {overdue ? "Overdue · " : "Due "}
            {formatDate(task.dueDate)}
          </span>
        </div>
      )}
    </motion.div>
  );
}
