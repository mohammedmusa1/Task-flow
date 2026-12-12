const express = require("express");
const userController = require("../controllers/userController");
const { authenticate } = require("../middleware/authMiddleware");
const { authRateLimiter } = require("../middleware/rateLimitMiddleware");
const { validateRequest } = require("../middleware/validateMiddleware");
const {
  updateProfileValidation,
  changePasswordValidation,
} = require("../utils/validators");

const router = express.Router();

router.use(authenticate);

router.get("/profile", userController.getProfile);
router.put(
  "/profile",
  updateProfileValidation,
  validateRequest,
  userController.updateProfile
);
router.put(
  "/password",
  authRateLimiter,
  changePasswordValidation,
  validateRequest,
  userController.changePassword
);

module.exports = router;
