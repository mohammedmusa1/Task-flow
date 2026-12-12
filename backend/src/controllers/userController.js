const authService = require("../services/authService");
const { Task } = require("../models/Task");
const asyncHandler = require("../utils/asyncHandler");
const { sendSuccess } = require("../utils/apiResponse");

const getProfile = asyncHandler(async (req, res) => {
  const [totalTasks, completedTasks] = await Promise.all([
    Task.countDocuments({ user: req.user._id }),
    Task.countDocuments({ user: req.user._id, status: "Completed" }),
  ]);

  return sendSuccess(res, 200, "Profile fetched successfully", {
    user: req.user,
    accountStats: {
      totalTasks,
      completedTasks,
      completionRate: totalTasks
        ? Math.round((completedTasks / totalTasks) * 100)
        : 0,
    },
  });
});

const updateProfile = asyncHandler(async (req, res) => {
  const user = await authService.updateUserProfile(req.user._id, req.body);
  return sendSuccess(res, 200, "Profile updated successfully", { user });
});

const changePassword = asyncHandler(async (req, res) => {
  await authService.changeUserPassword(req.user._id, req.body);
  return sendSuccess(res, 200, "Password updated successfully");
});

module.exports = { getProfile, updateProfile, changePassword };
