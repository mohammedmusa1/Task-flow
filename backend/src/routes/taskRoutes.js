const express = require("express");
const taskController = require("../controllers/taskController");
const { authenticate } = require("../middleware/authMiddleware");
const { validateRequest } = require("../middleware/validateMiddleware");
const {
  mongoIdParamValidation,
  createTaskValidation,
  updateTaskValidation,
  updateTaskStatusValidation,
  listTasksQueryValidation,
} = require("../utils/validators");

const router = express.Router();

router.use(authenticate);

router.get(
  "/",
  listTasksQueryValidation,
  validateRequest,
  taskController.getTasks
);
router.post(
  "/",
  createTaskValidation,
  validateRequest,
  taskController.createTask
);
router.get(
  "/:id",
  mongoIdParamValidation,
  validateRequest,
  taskController.getTask
);
router.put(
  "/:id",
  updateTaskValidation,
  validateRequest,
  taskController.updateTask
);
router.patch(
  "/:id",
  updateTaskValidation,
  validateRequest,
  taskController.updateTask
);
router.patch(
  "/:id/status",
  updateTaskStatusValidation,
  validateRequest,
  taskController.updateTaskStatus
);
router.delete(
  "/:id",
  mongoIdParamValidation,
  validateRequest,
  taskController.deleteTask
);

module.exports = router;
