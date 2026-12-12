const express = require("express");
const authController = require("../controllers/authController");
const { authenticate } = require("../middleware/authMiddleware");
const { authRateLimiter } = require("../middleware/rateLimitMiddleware");
const { validateRequest } = require("../middleware/validateMiddleware");
const {
  registerValidation,
  loginValidation,
} = require("../utils/validators");

const router = express.Router();

router.post(
  "/register",
  authRateLimiter,
  registerValidation,
  validateRequest,
  authController.register
);

router.post(
  "/login",
  authRateLimiter,
  loginValidation,
  validateRequest,
  authController.login
);

router.post("/logout", authController.logout);
router.get("/me", authenticate, authController.getMe);

module.exports = router;
