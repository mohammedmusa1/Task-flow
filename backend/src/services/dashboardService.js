const { Task } = require("../models/Task");
const Activity = require("../models/Activity");

function toLocalDateKey(value) {
  const d = new Date(value);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

/**
 * Compute live dashboard metrics, weekly productivity series, and recent activity feed.
 */
async function getDashboardStats(userId) {
  const now = new Date();
  const startOfSevenDaysAgo = new Date(now);
  startOfSevenDaysAgo.setHours(0, 0, 0, 0);
  startOfSevenDaysAgo.setDate(startOfSevenDaysAgo.getDate() - 6);

  const [allTasks, recentActivities] = await Promise.all([
    Task.find({ user: userId }).sort({ dueDate: 1, createdAt: -1 }).lean(),
    Activity.find({ user: userId })
      .sort({ createdAt: -1 })
      .limit(10)
      .lean(),
  ]);

  const counts = {
    total: allTasks.length,
    todo: 0,
    inProgress: 0,
    review: 0,
    completed: 0,
    pending: 0,
    overdue: 0,
  };

  const priorityCounts = {
    Low: 0,
    Medium: 0,
    High: 0,
    Critical: 0,
  };

  const categoryMap = {};

  for (const task of allTasks) {
    if (task.status === "Todo") {
      counts.todo += 1;
      counts.pending += 1;
    } else if (task.status === "In Progress") {
      counts.inProgress += 1;
    } else if (task.status === "Review") {
      counts.review += 1;
      counts.pending += 1;
    } else if (task.status === "Completed") {
      counts.completed += 1;
    }

    if (task.status !== "Completed" && task.dueDate && new Date(task.dueDate) < now) {
      counts.overdue += 1;
    }

    if (priorityCounts[task.priority] !== undefined) {
      priorityCounts[task.priority] += 1;
    }

    const cat = task.category || "General";
    categoryMap[cat] = (categoryMap[cat] || 0) + 1;
  }

  const completionPercentage = counts.total
    ? Math.round((counts.completed / counts.total) * 100)
    : 0;

  // Build 7-day rolling productivity series from actual createdAt & completedAt timestamps
  const dayFormatter = new Intl.DateTimeFormat("en-US", { weekday: "short" });
  const days = [];
  const dayLookup = new Map();

  for (let i = 0; i < 7; i += 1) {
    const date = new Date(startOfSevenDaysAgo);
    date.setDate(startOfSevenDaysAgo.getDate() + i);
    const key = toLocalDateKey(date);
    const entry = {
      date: key,
      day: dayFormatter.format(date),
      created: 0,
      completed: 0,
    };
    days.push(entry);
    dayLookup.set(key, entry);
  }

  for (const task of allTasks) {
    const createdKey = toLocalDateKey(task.createdAt);
    if (dayLookup.has(createdKey)) {
      dayLookup.get(createdKey).created += 1;
    }
    if (task.completedAt) {
      const completedKey = toLocalDateKey(task.completedAt);
      if (dayLookup.has(completedKey)) {
        dayLookup.get(completedKey).completed += 1;
      }
    }
  }

  const upcomingTasks = allTasks
    .filter((t) => t.status !== "Completed")
    .sort((a, b) => {
      if (!a.dueDate && !b.dueDate) return 0;
      if (!a.dueDate) return 1;
      if (!b.dueDate) return -1;
      return new Date(a.dueDate) - new Date(b.dueDate);
    })
    .slice(0, 5);

  const categoryBreakdown = Object.entries(categoryMap)
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 6);

  return {
    summary: {
      totalTasks: counts.total,
      completedTasks: counts.completed,
      pendingTasks: counts.pending,
      todoTasks: counts.todo,
      inProgressTasks: counts.inProgress,
      reviewTasks: counts.review,
      overdueTasks: counts.overdue,
      completionPercentage,
    },
    priorityDistribution: priorityCounts,
    categoryBreakdown,
    weeklyProductivity: days,
    recentActivities,
    upcomingTasks,
  };
}

module.exports = { getDashboardStats };
