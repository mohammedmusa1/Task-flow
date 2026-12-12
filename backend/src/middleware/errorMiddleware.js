const env = require("../config/env");
const ApiError = require("../utils/ApiError");

/**
 * Fallback handler for unmatched API routes.
 */
function notFoundHandler(req, _res, next) {
  next(new ApiError(404, `Route not found: ${req.method} ${req.originalUrl}`));
}

/**
 * Centralized Express error handler returning uniform JSON error payloads.
 */
function errorHandler(err, _req, res, _next) {
  let statusCode = err.statusCode || 500;
  let message = err.message || "Internal server error";
  let errors = err.errors || null;

  if (err.name === "CastError") {
    statusCode = 400;
    message = `Invalid ${err.path} identifier`;
  } else if (err.name === "ValidationError") {
    statusCode = 400;
    message = "Validation failed";
    errors = Object.values(err.errors).map((item) => ({
      field: item.path,
      message: item.message,
    }));
  } else if (err.code === 11000) {
    statusCode = 409;
    const duplicateField = Object.keys(err.keyValue || {})[0] || "field";
    message = `An account with this ${duplicateField} already exists`;
  } else if (err.type === "entity.parse.failed") {
    statusCode = 400;
    message = "Malformed JSON request body";
  }

  if (statusCode >= 500 && env.nodeEnv !== "test") {
    console.error("[error]", err);
  }

  const response = {
    success: false,
    message,
  };

  if (errors) {
    response.errors = errors;
  }

  if (env.nodeEnv === "development" && statusCode >= 500) {
    response.stack = err.stack;
  }

  res.status(statusCode).json(response);
}

module.exports = { notFoundHandler, errorHandler };
