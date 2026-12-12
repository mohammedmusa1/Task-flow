import { useEffect, useState } from "react";
import { Plus, Search } from "lucide-react";
import { useTasks } from "../hooks/useTasks";
import { useDebounce } from "../hooks/useDebounce";
import { TASK_PRIORITIES } from "../utils/constants";
import KanbanBoard from "../components/kanban/KanbanBoard";
import TaskFormModal from "../components/tasks/TaskFormModal";
import TaskDetailsModal from "../components/tasks/TaskDetailsModal";
import ConfirmDialog from "../components/common/ConfirmDialog";
import LoadingSpinner from "../components/common/LoadingSpinner";
import ErrorState from "../components/common/ErrorState";
import Button from "../components/common/Button";

export default function KanbanPage() {
  const {
    tasks,
    filters,
    setFilters,
    loading,
    error,
    refetch,
    createTask,
    updateTask,
    moveTaskStatus,
    deleteTask,
  } = useTasks({ sortBy: "position", sortOrder: "asc", limit: 100 });

  const [searchInput, setSearchInput] = useState("");
  const debouncedSearch = useDebounce(searchInput, 250);

  const [formOpen, setFormOpen] = useState(false);
  const [defaultStatus, setDefaultStatus] = useState("Todo");
  const [editingTask, setEditingTask] = useState(null);
  const [viewingTask, setViewingTask] = useState(null);
  const [deletingTask, setDeletingTask] = useState(null);
  const [deleteLoading, setDeleteLoading] = useState(false);

  useEffect(() => {
    setFilters((prev) =>
      prev.search === debouncedSearch ? prev : { ...prev, search: debouncedSearch }
    );
  }, [debouncedSearch, setFilters]);

  useEffect(() => {
    const onMutated = () => refetch();
    window.addEventListener("taskflow:tasks-mutated", onMutated);
    return () => window.removeEventListener("taskflow:tasks-mutated", onMutated);
  }, [refetch]);

  const handleQuickAdd = (columnStatus) => {
    setEditingTask(null);
    setDefaultStatus(columnStatus);
    setFormOpen(true);
  };

  const handleFormSubmit = async (payload) => {
    if (editingTask) {
      const updated = await updateTask(editingTask._id, payload);
      if (viewingTask?._id === updated._id) setViewingTask(updated);
    } else {
      await createTask(payload);
    }
  };

  const handleConfirmDelete = async () => {
    if (!deletingTask) return;
    setDeleteLoading(true);
    try {
      await deleteTask(deletingTask._id);
      if (viewingTask?._id === deletingTask._id) setViewingTask(null);
      setDeletingTask(null);
    } finally {
      setDeleteLoading(false);
    }
  };

  const handleStatusChange = async (taskId, nextStatus, position) => {
    const updated = await moveTaskStatus(taskId, nextStatus, position);
    if (viewingTask?._id === taskId && updated) {
      setViewingTask(updated);
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-slate-900">
            Kanban Board
          </h2>
          <p className="mt-0.5 text-sm text-slate-500">
            Drag and drop cards between columns to persist workflow status changes.
          </p>
        </div>

        <Button onClick={() => handleQuickAdd("Todo")}>
          <Plus className="h-4 w-4" />
          Add Task
        </Button>
      </div>

      <div className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-3.5 shadow-card sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 sm:max-w-xs">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            placeholder="Filter board tasks..."
            aria-label="Filter board tasks"
            className="w-full rounded-xl border border-slate-200 bg-slate-50/50 py-2 pl-9 pr-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
          />
        </div>

        <div className="flex items-center gap-2">
          <label
            htmlFor="kanban-priority"
            className="text-xs font-medium text-slate-500"
          >
            Priority:
          </label>
          <select
            id="kanban-priority"
            value={filters.priority}
            onChange={(e) =>
              setFilters((prev) => ({ ...prev, priority: e.target.value }))
            }
            className="rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-sm text-slate-700 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
          >
            <option value="all">All Priorities</option>
            {TASK_PRIORITIES.map((priority) => (
              <option key={priority} value={priority}>
                {priority}
              </option>
            ))}
          </select>
        </div>
      </div>

      {loading ? (
        <LoadingSpinner label="Loading Kanban board..." />
      ) : error ? (
        <ErrorState message={error} onRetry={refetch} />
      ) : (
        <KanbanBoard
          tasks={tasks}
          onMoveStatus={handleStatusChange}
          onQuickAdd={handleQuickAdd}
          onOpenTask={(task) => setViewingTask(task)}
          onEditTask={(task) => {
            setEditingTask(task);
            setFormOpen(true);
          }}
          onDeleteTask={(task) => setDeletingTask(task)}
        />
      )}

      <TaskFormModal
        isOpen={formOpen}
        onClose={() => {
          setFormOpen(false);
          setEditingTask(null);
        }}
        initialTask={editingTask}
        defaultStatus={defaultStatus}
        onSubmit={handleFormSubmit}
      />

      <TaskDetailsModal
        task={viewingTask}
        isOpen={Boolean(viewingTask)}
        onClose={() => setViewingTask(null)}
        onEdit={(task) => {
          setViewingTask(null);
          setEditingTask(task);
          setFormOpen(true);
        }}
        onDelete={(task) => setDeletingTask(task)}
        onStatusChange={(id, status) => handleStatusChange(id, status)}
      />

      <ConfirmDialog
        isOpen={Boolean(deletingTask)}
        onClose={() => setDeletingTask(null)}
        onConfirm={handleConfirmDelete}
        loading={deleteLoading}
        title="Delete Task"
        message={
          deletingTask
            ? `Delete "${deletingTask.title}" permanently? This cannot be undone.`
            : ""
        }
        confirmLabel="Delete Task"
      />
    </div>
  );
}
