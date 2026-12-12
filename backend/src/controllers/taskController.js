const taskService = require("../services/taskService");
const asyncHandler = require("../utils/asyncHandler");
const { sendSuccess } = require("../utils/apiResponse");

const getTasks = asyncHandler(async (req, res) => {
  const result = await taskService.listTasks(req.user._id, req.query);
  return sendSuccess(
    res,
    200,
    "Tasks fetched successfully",
    { tasks: result.tasks, categories: result.categories },
    result.pagination
  );
});

const getTask = asyncHandler(async (req, res) => {
  const task = await taskService.getTaskById(req.user._id, req.params.id);
  return sendSuccess(res, 200, "Task fetched successfully", { task });
});

const createTask = asyncHandler(async (req, res) => {
  const task = await taskService.createTask(req.user._id, req.body);
  return sendSuccess(res, 201, "Task created successfully", { task });
});

const updateTask = asyncHandler(async (req, res) => {
  const task = await taskService.updateTask(
    req.user._id,
    req.params.id,
    req.body
  );
  return sendSuccess(res, 200, "Task updated successfully", { task });
});

const updateTaskStatus = asyncHandler(async (req, res) => {
  const task = await taskService.updateTaskStatus(
    req.user._id,
    req.params.id,
    req.body
  );
  return sendSuccess(res, 200, "Task status updated successfully", { task });
});

const deleteTask = asyncHandler(async (req, res) => {
  await taskService.deleteTask(req.user._id, req.params.id);
  return sendSuccess(res, 200, "Task deleted successfully");
});

module.exports = {
  getTasks,
  getTask,
  createTask,
  updateTask,
  updateTaskStatus,
  deleteTask,
};
