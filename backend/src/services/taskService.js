const { Task } = require("../models/Task");
const ApiError = require("../utils/ApiError");
const { recordActivity } = require("./activityService");

const PRIORITY_WEIGHT = {
  Critical: 4,
  High: 3,
  Medium: 2,
  Low: 1,
};

function escapeRegex(text) {
  return text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

async function listTasks(userId, queryParams) {
  const {
    search = "",
    status = "all",
    priority = "all",
    category = "all",
    overdue,
    sortBy = "createdAt",
    sortOrder = "desc",
    page = 1,
    limit = 50,
  } = queryParams;

  const filter = { user: userId };

  if (status && status !== "all") {
    filter.status = status;
  }
  if (priority && priority !== "all") {
    filter.priority = priority;
  }
  if (category && category !== "all") {
    filter.category = category;
  }
  if (overdue === "true") {
    filter.dueDate = { $lt: new Date() };
    filter.status = { $ne: "Completed" };
  }
  if (search && search.trim()) {
    const regex = new RegExp(escapeRegex(search.trim()), "i");
    filter.$or = [
      { title: regex },
      { description: regex },
      { category: regex },
      { tags: regex },
    ];
  }

  const pageNum = Math.max(1, Number(page) || 1);
  const limitNum = Math.min(100, Math.max(1, Number(limit) || 50));
  const skip = (pageNum - 1) * limitNum;
  const direction = sortOrder === "asc" ? 1 : -1;

  let tasks;
  let total;

  if (sortBy === "priority") {
    const allMatched = await Task.find(filter).lean();
    allMatched.sort((a, b) => {
      const diff =
        (PRIORITY_WEIGHT[a.priority] || 0) - (PRIORITY_WEIGHT[b.priority] || 0);
      return direction === 1 ? diff : -diff;
    });
    total = allMatched.length;
    tasks = allMatched.slice(skip, skip + limitNum);
  } else {
    const sortObj = { [sortBy]: direction };
    if (sortBy !== "createdAt") {
      sortObj.createdAt = -1;
    }

    [tasks, total] = await Promise.all([
      Task.find(filter).sort(sortObj).skip(skip).limit(limitNum),
      Task.countDocuments(filter),
    ]);
  }

  const categories = await Task.distinct("category", { user: userId });

  return {
    tasks,
    categories: categories.filter(Boolean).sort(),
    pagination: {
      page: pageNum,
      limit: limitNum,
      total,
      totalPages: Math.max(1, Math.ceil(total / limitNum)),
    },
  };
}

async function getTaskById(userId, taskId) {
  const task = await Task.findOne({ _id: taskId, user: userId });
  if (!task) {
    throw new ApiError(404, "Task not found");
  }
  return task;
}

async function createTask(userId, data) {
  const status = data.status || "Todo";
  const countInColumn = await Task.countDocuments({ user: userId, status });

  const task = await Task.create({
    title: data.title,
    description: data.description || "",
    status,
    priority: data.priority || "Medium",
    category: data.category || "General",
    dueDate: data.dueDate ? new Date(data.dueDate) : null,
    tags: Array.isArray(data.tags) ? data.tags : [],
    position: countInColumn,
    user: userId,
  });

  await recordActivity({
    userId,
    taskId: task._id,
    action: status === "Completed" ? "task_completed" : "task_created",
    summary: `Created task "${task.title}" in ${task.status}`,
    metadata: { status: task.status, priority: task.priority },
  });

  return task;
}

async function updateTask(userId, taskId, updates) {
  const task = await Task.findOne({ _id: taskId, user: userId });
  if (!task) {
    throw new ApiError(404, "Task not found");
  }

  const previousStatus = task.status;
  const fields = [
    "title",
    "description",
    "status",
    "priority",
    "category",
    "tags",
    "position",
  ];

  for (const field of fields) {
    if (updates[field] !== undefined) {
      task[field] = updates[field];
    }
  }

  if (updates.dueDate !== undefined) {
    task.dueDate = updates.dueDate ? new Date(updates.dueDate) : null;
  }

  await task.save();

  let action = "task_updated";
  let summary = `Updated task "${task.title}"`;

  if (previousStatus !== task.status) {
    if (task.status === "Completed") {
      action = "task_completed";
      summary = `Completed task "${task.title}"`;
    } else {
      action = "status_changed";
      summary = `Moved "${task.title}" from ${previousStatus} to ${task.status}`;
    }
  }

  await recordActivity({
    userId,
    taskId: task._id,
    action,
    summary,
    metadata: { from: previousStatus, to: task.status },
  });

  return task;
}

async function updateTaskStatus(userId, taskId, { status, position }) {
  const task = await Task.findOne({ _id: taskId, user: userId });
  if (!task) {
    throw new ApiError(404, "Task not found");
  }

  const previousStatus = task.status;
  task.status = status;
  if (typeof position === "number") {
    task.position = position;
  }

  await task.save();

  if (previousStatus !== status) {
    const isCompleted = status === "Completed";
    await recordActivity({
      userId,
      taskId: task._id,
      action: isCompleted ? "task_completed" : "status_changed",
      summary: isCompleted
        ? `Completed task "${task.title}"`
        : `Moved "${task.title}" from ${previousStatus} to ${status}`,
      metadata: { from: previousStatus, to: status },
    });
  }

  return task;
}

async function deleteTask(userId, taskId) {
  const task = await Task.findOneAndDelete({ _id: taskId, user: userId });
  if (!task) {
    throw new ApiError(404, "Task not found");
  }

  await recordActivity({
    userId,
    taskId: null,
    action: "task_deleted",
    summary: `Deleted task "${task.title}"`,
    metadata: { title: task.title, status: task.status },
  });

  return task;
}

module.exports = {
  listTasks,
  getTaskById,
  createTask,
  updateTask,
  updateTaskStatus,
  deleteTask,
};
