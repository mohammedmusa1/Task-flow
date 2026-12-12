const { body, param, query } = require("express-validator");
const { TASK_STATUSES, TASK_PRIORITIES } = require("../models/Task");

const registerValidation = [
  body("name")
    .trim()
    .notEmpty()
    .withMessage("Full name is required")
    .isLength({ min: 2, max: 80 })
    .withMessage("Name must be between 2 and 80 characters"),
  body("email")
    .trim()
    .notEmpty()
    .withMessage("Email address is required")
    .isEmail()
    .withMessage("Please provide a valid email address")
    .normalizeEmail(),
  body("password")
    .notEmpty()
    .withMessage("Password is required")
    .isLength({ min: 8, max: 128 })
    .withMessage("Password must be at least 8 characters")
    .matches(/^(?=.*[A-Za-z])(?=.*\d).+$/)
    .withMessage("Password must contain at least one letter and one number"),
  body("jobTitle")
    .optional()
    .trim()
    .isLength({ max: 80 })
    .withMessage("Job title cannot exceed 80 characters"),
  body("department")
    .optional()
    .trim()
    .isLength({ max: 80 })
    .withMessage("Department cannot exceed 80 characters"),
];

const loginValidation = [
  body("email")
    .trim()
    .notEmpty()
    .withMessage("Email address is required")
    .isEmail()
    .withMessage("Please provide a valid email address")
    .normalizeEmail(),
  body("password").notEmpty().withMessage("Password is required"),
];

const updateProfileValidation = [
  body("name")
    .optional()
    .trim()
    .isLength({ min: 2, max: 80 })
    .withMessage("Name must be between 2 and 80 characters"),
  body("jobTitle")
    .optional()
    .trim()
    .isLength({ max: 80 })
    .withMessage("Job title cannot exceed 80 characters"),
  body("department")
    .optional()
    .trim()
    .isLength({ max: 80 })
    .withMessage("Department cannot exceed 80 characters"),
  body("bio")
    .optional()
    .trim()
    .isLength({ max: 300 })
    .withMessage("Bio cannot exceed 300 characters"),
  body("avatarColor")
    .optional()
    .trim()
    .matches(/^#[0-9a-fA-F]{6}$/)
    .withMessage("Avatar color must be a valid hex color"),
];

const changePasswordValidation = [
  body("currentPassword")
    .notEmpty()
    .withMessage("Current password is required"),
  body("newPassword")
    .notEmpty()
    .withMessage("New password is required")
    .isLength({ min: 8, max: 128 })
    .withMessage("New password must be at least 8 characters")
    .matches(/^(?=.*[A-Za-z])(?=.*\d).+$/)
    .withMessage("New password must contain at least one letter and one number"),
];

const mongoIdParamValidation = [
  param("id").isMongoId().withMessage("Invalid task ID format"),
];

const createTaskValidation = [
  body("title")
    .trim()
    .notEmpty()
    .withMessage("Task title is required")
    .isLength({ min: 2, max: 140 })
    .withMessage("Title must be between 2 and 140 characters"),
  body("description")
    .optional()
    .trim()
    .isLength({ max: 2000 })
    .withMessage("Description cannot exceed 2000 characters"),
  body("status")
    .optional()
    .isIn(TASK_STATUSES)
    .withMessage(`Status must be one of: ${TASK_STATUSES.join(", ")}`),
  body("priority")
    .optional()
    .isIn(TASK_PRIORITIES)
    .withMessage(`Priority must be one of: ${TASK_PRIORITIES.join(", ")}`),
  body("category")
    .optional()
    .trim()
    .isLength({ min: 1, max: 40 })
    .withMessage("Category must be between 1 and 40 characters"),
  body("dueDate")
    .optional({ nullable: true, checkFalsy: true })
    .isISO8601()
    .withMessage("Due date must be a valid ISO date"),
  body("tags")
    .optional()
    .isArray({ max: 8 })
    .withMessage("Tags must be an array of up to 8 strings"),
  body("tags.*")
    .optional()
    .isString()
    .trim()
    .isLength({ min: 1, max: 24 })
    .withMessage("Each tag must be between 1 and 24 characters"),
];

const updateTaskValidation = [
  ...mongoIdParamValidation,
  body("title")
    .optional()
    .trim()
    .isLength({ min: 2, max: 140 })
    .withMessage("Title must be between 2 and 140 characters"),
  body("description")
    .optional()
    .trim()
    .isLength({ max: 2000 })
    .withMessage("Description cannot exceed 2000 characters"),
  body("status")
    .optional()
    .isIn(TASK_STATUSES)
    .withMessage(`Status must be one of: ${TASK_STATUSES.join(", ")}`),
  body("priority")
    .optional()
    .isIn(TASK_PRIORITIES)
    .withMessage(`Priority must be one of: ${TASK_PRIORITIES.join(", ")}`),
  body("category")
    .optional()
    .trim()
    .isLength({ min: 1, max: 40 })
    .withMessage("Category must be between 1 and 40 characters"),
  body("dueDate")
    .optional({ nullable: true, checkFalsy: true })
    .isISO8601()
    .withMessage("Due date must be a valid ISO date"),
  body("tags")
    .optional()
    .isArray({ max: 8 })
    .withMessage("Tags must be an array of up to 8 strings"),
  body("position")
    .optional()
    .isInt({ min: 0 })
    .withMessage("Position must be a non-negative integer"),
];

const updateTaskStatusValidation = [
  ...mongoIdParamValidation,
  body("status")
    .notEmpty()
    .withMessage("Status is required")
    .isIn(TASK_STATUSES)
    .withMessage(`Status must be one of: ${TASK_STATUSES.join(", ")}`),
  body("position")
    .optional()
    .isInt({ min: 0 })
    .withMessage("Position must be a non-negative integer"),
];

const listTasksQueryValidation = [
  query("status").optional().isIn(["all", ...TASK_STATUSES]),
  query("priority").optional().isIn(["all", ...TASK_PRIORITIES]),
  query("sortBy")
    .optional()
    .isIn(["createdAt", "updatedAt", "dueDate", "priority", "title", "position"]),
  query("sortOrder").optional().isIn(["asc", "desc"]),
  query("page").optional().isInt({ min: 1 }),
  query("limit").optional().isInt({ min: 1, max: 100 }),
];

module.exports = {
  registerValidation,
  loginValidation,
  updateProfileValidation,
  changePasswordValidation,
  mongoIdParamValidation,
  createTaskValidation,
  updateTaskValidation,
  updateTaskStatusValidation,
  listTasksQueryValidation,
};
