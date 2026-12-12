import { motion, AnimatePresence } from "motion/react";
import { useState } from "react";

// Custom modal dialog for add/edit tasks. Free — uses only AnimatePresence,
// motion.div, and HTML form elements. No Radix / paid dependencies.
export default function TaskModal({ isOpen, initialTask = null, onClose, onSave }) {
  const [task, setTask] = useState(initialTask || { title: "", description: "", status: "todo", priority: "medium", assignee: "" });

  const handleSave = async () => {
    if (!task.title.trim()) return;
    await onSave({ ...task });
    setTask({ title: "", description: "", status: "todo", priority: "medium", assignee: "" });
    onClose();
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence mode="wait">
      <motion.div
        className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50"
        animate={{ opacity: 0, transition: { duration: 0.2 } }}
        exit={{ opacity: 0, transition: { duration: 0.15 } }}
      >
        {/* Overlay */}
        <motion.div
          animate={{ opacity: 0.8 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="absolute inset-0"
        />
        {/* Modal panel with slide-up animation */}
        <motion.div
          className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md rounded-2xl border border-white/10 bg-devops-panel p-6 shadow-2xl transform transition-all duration-300"
          animate={{ translateY: [24, 0] }}
          exit={{ translateY: 0, opacity: 0, transition: { duration: 0.15 } }}
        >
          <h2 className="text-xl font-bold text-white mb-4 text-center">Add Task</h2>

          <div className="space-y-3 mb-4">
            <div>
              <label className="block text-sm text-slate-300 mb-1.5">Task title</label>
              <input
                value={task.title}
                onChange={(e) =>
                  setTask({ ...task, title: e.target.value })
                }
                className="w-full rounded-xl border border-white/10 bg-devops-panel/50 px-4 py-2 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-devops-accent focus:border-transparent"
                placeholder="What needs to be done?"
                required
              />
            </div>

            <div>
              <label className="block text-sm text-slate-300 mb-1.5">Description</label>
              <textarea
                value={task.description}
                onChange={(e) =>
                  setTask({ ...task, description: e.target.value })
                }
                rows={2}
                className="w-full rounded-xl border border-white/10 bg-devops-panel/50 px-4 py-2 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-devops-accent focus:border-transparent"
                placeholder="Additional details..."
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-xs text-slate-300 uppercase tracking-wider mb-1">Priority</label>
                <select
                  value={task.priority}
                  onChange={(e) => setTask({ ...task, priority: e.target.value })}
                  className="w-full rounded-xl border border-white/10 bg-devops-panel/50 px-3 py-1.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-devops-accent"
                >
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                  <option value="critical">Critical</option>
                </select>
              </div>
              <div>
                <label className="block text-xs text-slate-300 uppercase tracking-wider mb-1">Status</label>
                <select
                  value={task.status}
                  onChange={(e) => setTask({ ...task, status: e.target.value })}
                  className="w-full rounded-xl border border-white/10 bg-devops-panel/50 px-3 py-1.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-devops-accent"
                >
                  <option value="todo">To Do</option>
                  <option value="in-progress">In Progress</option>
                  <option value="done">Done</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs text-slate-300 uppercase tracking-wider mb-1">Assignee</label>
              <input
                value={task.assignee || ""}
                onChange={(e) => setTask({ ...task, assignee: e.target.value })}
                className="w-full rounded-xl border border-white/10 bg-devops-panel/50 px-4 py-2 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-devops-accent focus:border-transparent"
                placeholder="Optional"
              />
            </div>
          </div>

          <div className="flex gap-3 justify-end">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 rounded-xl border border-white/10 px-4 py-2 text-sm text-slate-300 transition-colors hover:bg-white/5 hover:text-white"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleSave}
              className="flex-1 rounded-xl bg-devops-accent px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-devops-accent/90"
            >
              Save Task
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
