// In-memory mock API with simulated delay (keeps frontend fully self-contained).
// Swap these functions to call real Express endpoints later without UI changes.
const TASKS_KEY = "devops-tasks-v1";
const delay = (ms) => new Promise((r) => setTimeout(r, ms));

const SEED = [
  { id: "t1", title: "Audit IAM roles", description: "Review least-privilege for CI runners", status: "todo", priority: "high", assignee: "Ops" },
  { id: "t2", title: "Pin base images", description: "Pin Docker base images by digest", status: "todo", priority: "medium", assignee: "Platform" },
  { id: "t3", title: "Rotate DB credentials", description: "Rotate production DB password", status: "in-progress", priority: "critical", assignee: "DBA" },
  { id: "t4", title: "Fix flaky pipeline", description: "Investigate intermittent test failures", status: "in-progress", priority: "high", assignee: "CI" },
  { id: "t5", title: "Update runbooks", description: "Document rollback procedure", status: "done", priority: "low", assignee: "SRE" },
  { id: "t6", title: "Enable autoscaling", description: "HPA for api service", status: "done", priority: "medium", assignee: "Platform" },
];

function load() {
  try {
    const raw = localStorage.getItem(TASKS_KEY);
    if (raw) return JSON.parse(raw);
  } catch { /* ignore */ }
  return [...SEED];
}

function save(tasks) {
  try { localStorage.setItem(TASKS_KEY, JSON.stringify(tasks)); } catch { /* ignore */ }
}

export async function fetchTasks() {
  await delay(350);
  return load();
}

export async function createTask(task) {
  await delay(250);
  const tasks = load();
  const next = [
    { id: `t${Date.now()}`, status: "todo", priority: "medium", assignee: "", description: "", ...task },
    ...tasks,
  ];
  save(next);
  return next;
}

export async function updateTasks(tasks) {
  await delay(150);
  save(tasks);
  return tasks;
}

export async function fetchStats(tasks) {
  await delay(250);
  const total = tasks.length;
  const byStatus = tasks.reduce(
    (acc, t) => ((acc[t.status] = (acc[t.status] || 0) + 1), acc),
    {}
  );
  const done = byStatus.done || 0;
  return [
    { label: "Total Tasks", value: total, delta: "+12%", tone: "cyan" },
    { label: "In Progress", value: byStatus["in-progress"] || 0, delta: "+4%", tone: "amber" },
    { label: "Completed", value: done, delta: "+18%", tone: "emerald" },
    { label: "Completion %", value: total ? Math.round((done / total) * 100) : 0, suffix: "%", delta: "+6%", tone: "violet" },
  ];
}
