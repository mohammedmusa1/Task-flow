import { useEffect, useState } from "react";
import { CheckSquare, Plus } from "lucide-react";
import { useTasks } from "../hooks/useTasks";
import { useDebounce } from "../hooks/useDebounce";
import TaskFilters from "../components/tasks/TaskFilters";
import TaskTable from "../components/tasks/TaskTable";
import TaskFormModal from "../components/tasks/TaskFormModal";
import TaskDetailsModal from "../components/tasks/TaskDetailsModal";
import ConfirmDialog from "../components/common/ConfirmDialog";
import LoadingSpinner from "../components/common/LoadingSpinner";
import ErrorState from "../components/common/ErrorState";
import EmptyState from "../components/common/EmptyState";
import Button from "../components/common/Button";

export default function TasksPage() {
  const {
    tasks,
    categories,
    pagination,
    filters,
    setFilters,
    loading,
    error,
    refetch,
    createTask,
    updateTask,
    moveTaskStatus,
    deleteTask,
  } = useTasks();

  const [searchInput, setSearchInput] = useState("");
  const debouncedSearch = useDebounce(searchInput, 280);

  const [formOpen, setFormOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [viewingTask, setViewingTask] = useState(null);
  const [deletingTask, setDeletingTask] = useState(null);
  const [deleteLoading, setDeleteLoading] = useState(false);

  useEffect(() => {
    setFilters((prev) =>
      prev.search === debouncedSearch
        ? prev
        : { ...prev, search: debouncedSearch, page: 1 }
    );
  }, [debouncedSearch, setFilters]);

  useEffect(() => {
    const onMutated = () => refetch();
    window.addEventListener("taskflow:tasks-mutated", onMutated);
    return () => window.removeEventListener("taskflow:tasks-mutated", onMutated);
  }, [refetch]);

  const handleFilterChange = (patch) => {
    setFilters((prev) => ({ ...prev, ...patch }));
  };

  const handleResetFilters = () => {
    setSearchInput("");
    setFilters({
      search: "",
      status: "all",
      priority: "all",
      category: "all",
      sortBy: "createdAt",
      sortOrder: "desc",
      page: 1,
    });
  };

  const handleFormSubmit = async (payload) => {
    if (editingTask) {
      const updated = await updateTask(editingTask._id, payload);
      if (viewingTask?._id === updated._id) {
        setViewingTask(updated);
      }
    } else {
      await createTask(payload);
    }
  };

  const handleConfirmDelete = async () => {
    if (!deletingTask) return;
    setDeleteLoading(true);
    try {
      await deleteTask(deletingTask._id);
      if (viewingTask?._id === deletingTask._id) {
        setViewingTask(null);
      }
      setDeletingTask(null);
    } finally {
      setDeleteLoading(false);
    }
  };

  const handleStatusChange = async (taskId, nextStatus) => {
    const updated = await moveTaskStatus(taskId, nextStatus);
    if (viewingTask?._id === taskId && updated) {
      setViewingTask(updated);
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-slate-900">
            All Tasks
          </h2>
          <p className="mt-0.5 text-sm text-slate-500">
            {pagination.total} {pagination.total === 1 ? "task" : "tasks"} matching
            current filters
          </p>
        </div>

        <Button
          onClick={() => {
            setEditingTask(null);
            setFormOpen(true);
          }}
        >
          <Plus className="h-4 w-4" />
          New Task
        </Button>
      </div>

      <TaskFilters
        searchValue={searchInput}
        onSearchChange={setSearchInput}
        filters={filters}
        categories={categories}
        onFilterChange={handleFilterChange}
        onReset={handleResetFilters}
      />

      {loading ? (
        <LoadingSpinner label="Fetching tasks..." />
      ) : error ? (
        <ErrorState message={error} onRetry={refetch} />
      ) : tasks.length === 0 ? (
        <EmptyState
          icon={CheckSquare}
          title="No tasks found"
          description={
            searchInput ||
            filters.status !== "all" ||
            filters.priority !== "all" ||
            filters.category !== "all"
              ? "Try adjusting your search or filter criteria."
              : "Create your first task to start tracking your workflow."
          }
          action={
            <Button
              onClick={() => {
                setEditingTask(null);
                setFormOpen(true);
              }}
            >
              <Plus className="h-4 w-4" />
              Create Task
            </Button>
          }
        />
      ) : (
        <TaskTable
          tasks={tasks}
          onView={(task) => setViewingTask(task)}
          onEdit={(task) => {
            setEditingTask(task);
            setFormOpen(true);
          }}
          onDelete={(task) => setDeletingTask(task)}
          onStatusChange={handleStatusChange}
        />
      )}

      <TaskFormModal
        isOpen={formOpen}
        onClose={() => {
          setFormOpen(false);
          setEditingTask(null);
        }}
        initialTask={editingTask}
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
        onStatusChange={handleStatusChange}
      />

      <ConfirmDialog
        isOpen={Boolean(deletingTask)}
        onClose={() => setDeletingTask(null)}
        onConfirm={handleConfirmDelete}
        loading={deleteLoading}
        title="Delete Task"
        message={
          deletingTask
            ? `Are you sure you want to permanently delete "${deletingTask.title}"? This action cannot be undone.`
            : ""
        }
        confirmLabel="Delete Task"
      />
    </div>
  );
}
