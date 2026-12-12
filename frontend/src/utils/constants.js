export const TASK_STATUSES = ["Todo", "In Progress", "Review", "Completed"];

export const TASK_PRIORITIES = ["Low", "Medium", "High", "Critical"];

export const TASK_CATEGORIES = [
  "Infrastructure",
  "CI/CD",
  "Security",
  "Database",
  "Monitoring",
  "Backend",
  "Frontend",
  "General",
];

export const STATUS_CONFIG = {
  Todo: {
    label: "To Do",
    badge: "bg-slate-100 text-slate-700 border-slate-200",
    dot: "bg-slate-400",
    columnAccent: "border-t-slate-400",
    ring: "ring-slate-300",
  },
  "In Progress": {
    label: "In Progress",
    badge: "bg-blue-50 text-blue-700 border-blue-200",
    dot: "bg-blue-500",
    columnAccent: "border-t-blue-500",
    ring: "ring-blue-300",
  },
  Review: {
    label: "Review",
    badge: "bg-violet-50 text-violet-700 border-violet-200",
    dot: "bg-violet-500",
    columnAccent: "border-t-violet-500",
    ring: "ring-violet-300",
  },
  Completed: {
    label: "Completed",
    badge: "bg-emerald-50 text-emerald-700 border-emerald-200",
    dot: "bg-emerald-500",
    columnAccent: "border-t-emerald-500",
    ring: "ring-emerald-300",
  },
};

export const PRIORITY_CONFIG = {
  Low: {
    label: "Low",
    badge: "bg-slate-100 text-slate-600 border-slate-200",
    dot: "bg-slate-400",
  },
  Medium: {
    label: "Medium",
    badge: "bg-sky-50 text-sky-700 border-sky-200",
    dot: "bg-sky-500",
  },
  High: {
    label: "High",
    badge: "bg-amber-50 text-amber-700 border-amber-200",
    dot: "bg-amber-500",
  },
  Critical: {
    label: "Critical",
    badge: "bg-rose-50 text-rose-700 border-rose-200",
    dot: "bg-rose-500",
  },
};

export const AVATAR_PALETTE = [
  "#2563eb",
  "#4f46e5",
  "#7c3aed",
  "#0284c7",
  "#059669",
  "#d97706",
];
