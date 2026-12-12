const jwt = require("jsonwebtoken");
const env = require("../config/env");
const User = require("../models/User");
const ApiError = require("../utils/ApiError");
const { recordActivity } = require("./activityService");

function signToken(user) {
  return jwt.sign(
    { sub: user._id.toString(), email: user.email, role: user.role },
    env.jwtSecret,
    { expiresIn: env.jwtExpiresIn }
  );
}

async function registerUser({ name, email, password, jobTitle, department }) {
  const existing = await User.findOne({ email: email.toLowerCase() });
  if (existing) {
    throw new ApiError(409, "An account with this email already exists");
  }

  const user = await User.create({
    name,
    email,
    password,
    ...(jobTitle ? { jobTitle } : {}),
    ...(department ? { department } : {}),
  });

  const token = signToken(user);
  return { user, token };
}

async function loginUser({ email, password }) {
  const user = await User.findOne({ email: email.toLowerCase() }).select("+password");
  if (!user) {
    throw new ApiError(401, "Invalid email or password");
  }

  const isMatch = await user.comparePassword(password);
  if (!isMatch) {
    throw new ApiError(401, "Invalid email or password");
  }

  user.lastLoginAt = new Date();
  await user.save({ validateBeforeSave: false });

  const safeUser = user.toJSON();
  const token = signToken(user);
  return { user: safeUser, token };
}

async function updateUserProfile(userId, updates) {
  const allowedFields = ["name", "jobTitle", "department", "bio", "avatarColor"];
  const payload = {};
  for (const field of allowedFields) {
    if (updates[field] !== undefined) {
      payload[field] = updates[field];
    }
  }

  const user = await User.findByIdAndUpdate(userId, payload, {
    new: true,
    runValidators: true,
  });

  if (!user) {
    throw new ApiError(404, "User not found");
  }

  await recordActivity({
    userId,
    action: "profile_updated",
    summary: "Updated profile settings",
  });

  return user;
}

async function changeUserPassword(userId, { currentPassword, newPassword }) {
  const user = await User.findById(userId).select("+password");
  if (!user) {
    throw new ApiError(404, "User not found");
  }

  const isMatch = await user.comparePassword(currentPassword);
  if (!isMatch) {
    throw new ApiError(400, "Current password is incorrect");
  }

  if (currentPassword === newPassword) {
    throw new ApiError(400, "New password must be different from your current password");
  }

  user.password = newPassword;
  await user.save();

  await recordActivity({
    userId,
    action: "password_changed",
    summary: "Changed account password",
  });

  return true;
}

module.exports = {
  registerUser,
  loginUser,
  updateUserProfile,
  changeUserPassword,
};
