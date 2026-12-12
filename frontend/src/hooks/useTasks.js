import { useCallback, useEffect, useState } from "react";
import { taskService } from "../services/taskService";
import { extractErrorMessage } from "../services/api";
import { useNotifications } from "../context/NotificationContext";

export function useTasks(initialFilters = {}) {
  const [tasks, setTasks] = useState([]);
  const [categories, setCategories] = useState([]);
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 50,
    total: 0,
    totalPages: 1,
  });
  const [filters, setFilters] = useState({
    search: "",
    status: "all",
    priority: "all",
    category: "all",
    sortBy: "createdAt",
    sortOrder: "desc",
    ...initialFilters,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const { notify } = useNotifications();

  const fetchTasks = useCallback(
    async (overrideFilters = null) => {
      setLoading(true);
      setError("");
      try {
        const query = overrideFilters || filters;
        const result = await taskService.list(query);
        setTasks(result.tasks);
        setCategories(result.categories);
        if (result.pagination) {
          setPagination(result.pagination);
        }
      } catch (err) {
        const msg = extractErrorMessage(err, "Failed to load tasks");
        setError(msg);
      } finally {
        setLoading(false);
      }
    },
    [filters]
  );

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  const createTask = useCallback(
    async (payload) => {
      const created = await taskService.create(payload);
      setTasks((prev) => [created, ...prev]);
      notify.success("Task created", `"${created.title}" added to ${created.status}.`);
      return created;
    },
    [notify]
  );

  const updateTask = useCallback(
    async (id, payload) => {
      const previous = tasks.find((t) => t._id === id);
      const updated = await taskService.update(id, payload);
      setTasks((prev) => prev.map((t) => (t._id === id ? updated : t)));

      if (previous?.status !== "Completed" && updated.status === "Completed") {
        notify.success("Task completed", `"${updated.title}" marked as Completed.`);
      } else {
        notify.success("Task updated", `Saved changes to "${updated.title}".`);
      }
      return updated;
    },
    [tasks, notify]
  );

  const moveTaskStatus = useCallback(
    async (id, nextStatus, position) => {
      const previousTasks = tasks;
      const target = tasks.find((t) => t._id === id);
      if (!target || (target.status === nextStatus && position === undefined)) {
        return target;
      }

      // Optimistic update for responsive Kanban transitions
      setTasks((prev) =>
        prev.map((t) =>
          t._id === id
            ? {
                ...t,
                status: nextStatus,
                ...(typeof position === "number" ? { position } : {}),
                completedAt:
                  nextStatus === "Completed" ? new Date().toISOString() : null,
              }
            : t
        )
      );

      try {
        const updated = await taskService.updateStatus(id, nextStatus, position);
        setTasks((prev) => prev.map((t) => (t._id === id ? updated : t)));

        if (nextStatus === "Completed") {
          notify.success("Task completed", `"${updated.title}" is now Completed.`);
        } else {
          notify.info("Status updated", `"${updated.title}" moved to ${nextStatus}.`);
        }
        return updated;
      } catch (err) {
        setTasks(previousTasks);
        notify.error("Move failed", extractErrorMessage(err, "Could not update task status."));
        throw err;
      }
    },
    [tasks, notify]
  );

  const deleteTask = useCallback(
    async (id) => {
      const target = tasks.find((t) => t._id === id);
      await taskService.remove(id);
      setTasks((prev) => prev.filter((t) => t._id !== id));
      notify.success(
        "Task deleted",
        target ? `"${target.title}" was removed.` : "Task removed."
      );
    },
    [tasks, notify]
  );

  return {
    tasks,
    categories,
    pagination,
    filters,
    setFilters,
    loading,
    error,
    refetch: fetchTasks,
    createTask,
    updateTask,
    moveTaskStatus,
    deleteTask,
  };
}
