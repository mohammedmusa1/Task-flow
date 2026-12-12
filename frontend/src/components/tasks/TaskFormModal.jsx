import { useEffect, useState } from "react";
import Modal from "../common/Modal";
import Button from "../common/Button";
import {
  TASK_CATEGORIES,
  TASK_PRIORITIES,
  TASK_STATUSES,
} from "../../utils/constants";
import { formatInputDate } from "../../utils/formatters";
import { validateTaskForm } from "../../utils/validators";
import { extractErrorMessage } from "../../services/api";

const INITIAL_FORM = {
  title: "",
  description: "",
  status: "Todo",
  priority: "Medium",
  category: "General",
  dueDate: "",
  tagsText: "",
};

export default function TaskFormModal({
  isOpen,
  onClose,
  onSubmit,
  initialTask = null,
  defaultStatus = "Todo",
}) {
  const isEditing = Boolean(initialTask?._id);
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    setErrors({});
    setServerError("");

    if (initialTask) {
      setForm({
        title: initialTask.title || "",
        description: initialTask.description || "",
        status: initialTask.status || "Todo",
        priority: initialTask.priority || "Medium",
        category: initialTask.category || "General",
        dueDate: formatInputDate(initialTask.dueDate),
        tagsText: Array.isArray(initialTask.tags)
          ? initialTask.tags.join(", ")
          : "",
      });
    } else {
      setForm({ ...INITIAL_FORM, status: defaultStatus || "Todo" });
    }
  }, [isOpen, initialTask, defaultStatus]);

  const handleChange = (field) => (event) => {
    const value = event.target.value;
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: "" }));
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const validationErrors = validateTaskForm(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const tags = form.tagsText
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean)
      .slice(0, 8);

    const payload = {
      title: form.title.trim(),
      description: form.description.trim(),
      status: form.status,
      priority: form.priority,
      category: form.category.trim() || "General",
      dueDate: form.dueDate ? new Date(`${form.dueDate}T23:59:59`).toISOString() : null,
      tags,
    };

    setSubmitting(true);
    setServerError("");
    try {
      await onSubmit(payload);
      onClose();
    } catch (err) {
      setServerError(extractErrorMessage(err, "Unable to save task"));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={isEditing ? "Edit Task" : "Create New Task"}
      subtitle={
        isEditing
          ? "Update details, priority, status, or due date."
          : "Add a task to your workspace and track its progress."
      }
      maxWidth="max-w-xl"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        {serverError && (
          <div className="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-medium text-rose-700">
            {serverError}
          </div>
        )}

        <div>
          <label
            htmlFor="task-title"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-600"
          >
            Title <span className="text-rose-500">*</span>
          </label>
          <input
            id="task-title"
            type="text"
            value={form.title}
            onChange={handleChange("title")}
            placeholder="e.g., Harden Kubernetes ingress TLS policy"
            className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
          />
          {errors.title && (
            <p className="mt-1 text-xs text-rose-600">{errors.title}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="task-description"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-600"
          >
            Description
          </label>
          <textarea
            id="task-description"
            rows={3}
            value={form.description}
            onChange={handleChange("description")}
            placeholder="Add acceptance criteria, runbook links, or context..."
            className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
          />
          {errors.description && (
            <p className="mt-1 text-xs text-rose-600">{errors.description}</p>
          )}
        </div>

        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-3">
          <div>
            <label
              htmlFor="task-status"
              className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-600"
            >
              Status
            </label>
            <select
              id="task-status"
              value={form.status}
              onChange={handleChange("status")}
              className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
            >
              {TASK_STATUSES.map((status) => (
                <option key={status} value={status}>
                  {status === "Todo" ? "To Do" : status}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="task-priority"
              className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-600"
            >
              Priority
            </label>
            <select
              id="task-priority"
              value={form.priority}
              onChange={handleChange("priority")}
              className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
            >
              {TASK_PRIORITIES.map((priority) => (
                <option key={priority} value={priority}>
                  {priority}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="task-due-date"
              className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-600"
            >
              Due Date
            </label>
            <input
              id="task-due-date"
              type="date"
              value={form.dueDate}
              onChange={handleChange("dueDate")}
              className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="task-category"
              className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-600"
            >
              Category
            </label>
            <input
              id="task-category"
              type="text"
              list="task-category-options"
              value={form.category}
              onChange={handleChange("category")}
              placeholder="e.g., Infrastructure"
              className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
            />
            <datalist id="task-category-options">
              {TASK_CATEGORIES.map((cat) => (
                <option key={cat} value={cat} />
              ))}
            </datalist>
            {errors.category && (
              <p className="mt-1 text-xs text-rose-600">{errors.category}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="task-tags"
              className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-600"
            >
              Tags (comma-separated)
            </label>
            <input
              id="task-tags"
              type="text"
              value={form.tagsText}
              onChange={handleChange("tagsText")}
              placeholder="k8s, terraform, urgent"
              className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
            />
          </div>
        </div>

        <div className="flex items-center justify-end gap-3 border-t border-slate-100 pt-4">
          <Button variant="secondary" onClick={onClose} disabled={submitting}>
            Cancel
          </Button>
          <Button type="submit" loading={submitting}>
            {isEditing ? "Save Changes" : "Create Task"}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
