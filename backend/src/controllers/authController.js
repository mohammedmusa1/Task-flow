const authService = require("../services/authService");
const asyncHandler = require("../utils/asyncHandler");
const { sendSuccess } = require("../utils/apiResponse");

const register = asyncHandler(async (req, res) => {
  const { user, token } = await authService.registerUser(req.body);
  return sendSuccess(res, 201, "Account registered successfully", {
    user,
    token,
  });
});

const login = asyncHandler(async (req, res) => {
  const { user, token } = await authService.loginUser(req.body);
  return sendSuccess(res, 200, "Logged in successfully", {
    user,
    token,
  });
});

const logout = asyncHandler(async (_req, res) => {
  return sendSuccess(res, 200, "Logged out successfully");
});

const getMe = asyncHandler(async (req, res) => {
  return sendSuccess(res, 200, "Authenticated user fetched", {
    user: req.user,
  });
});

module.exports = { register, login, logout, getMe };
