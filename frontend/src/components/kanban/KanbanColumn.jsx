import { useState } from "react";
import { AnimatePresence } from "motion/react";
import { Plus } from "lucide-react";
import { STATUS_CONFIG } from "../../utils/constants";
import KanbanCard from "./KanbanCard";

export default function KanbanColumn({
  status,
  tasks,
  draggingTaskId,
  onDragStart,
  onDragEnd,
  onDropTask,
  onQuickAdd,
  onOpenTask,
  onEditTask,
  onDeleteTask,
  onMoveStatus,
}) {
  const [isOver, setIsOver] = useState(false);
  const cfg = STATUS_CONFIG[status] || STATUS_CONFIG.Todo;

  const handleDragOver = (event) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = "move";
    if (!isOver) setIsOver(true);
  };

  const handleDragLeave = (event) => {
    if (!event.currentTarget.contains(event.relatedTarget)) {
      setIsOver(false);
    }
  };

  const handleDrop = (event) => {
    event.preventDefault();
    setIsOver(false);
    const taskId = event.dataTransfer.getData("text/plain") || draggingTaskId;
    if (taskId) {
      onDropTask(taskId, status, tasks.length);
    }
  };

  return (
    <div
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      className={`flex min-h-[420px] flex-col rounded-2xl border border-t-4 bg-slate-100/70 p-3 transition-colors ${
        cfg.columnAccent
      } ${
        isOver
          ? `border-indigo-300 bg-indigo-50/50 ring-2 ${cfg.ring}`
          : "border-slate-200"
      }`}
    >
      <div className="mb-3 flex items-center justify-between px-1">
        <div className="flex items-center gap-2">
          <span className={`h-2 w-2 rounded-full ${cfg.dot}`} />
          <h3 className="text-sm font-semibold text-slate-800">{cfg.label}</h3>
          <span className="rounded-full bg-white px-2 py-0.5 text-xs font-semibold text-slate-600 shadow-sm">
            {tasks.length}
          </span>
        </div>

        <button
          type="button"
          onClick={() => onQuickAdd(status)}
          title={`Add task to ${cfg.label}`}
          aria-label={`Add task to ${cfg.label}`}
          className="rounded-lg p-1 text-slate-500 transition-colors hover:bg-white hover:text-indigo-600"
        >
          <Plus className="h-4 w-4" />
        </button>
      </div>

      <div className="flex flex-1 flex-col gap-2.5">
        <AnimatePresence initial={false}>
          {tasks.map((task) => (
            <KanbanCard
              key={task._id}
              task={task}
              isDragging={draggingTaskId === task._id}
              onDragStart={onDragStart}
              onDragEnd={onDragEnd}
              onOpen={onOpenTask}
              onEdit={onEditTask}
              onDelete={onDeleteTask}
              onMoveStatus={onMoveStatus}
            />
          ))}
        </AnimatePresence>

        {tasks.length === 0 && (
          <div className="flex flex-1 items-center justify-center rounded-xl border border-dashed border-slate-300/80 bg-white/40 px-4 py-8 text-center">
            <p className="text-xs font-medium text-slate-400">
              {isOver
                ? `Drop task into ${cfg.label}`
                : `No tasks in ${cfg.label}`}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
