const dotenv = require("dotenv");
const path = require("path");

dotenv.config({ path: path.resolve(__dirname, "../../.env") });

const nodeEnv = process.env.NODE_ENV || "development";
const jwtSecret = process.env.JWT_SECRET;

if (!jwtSecret && nodeEnv === "production") {
  throw new Error("JWT_SECRET environment variable is required in production.");
}

if (!jwtSecret) {
  console.warn(
    "[config] JWT_SECRET is not set. Using ephemeral development fallback secret."
  );
}

const allowedOrigins = (process.env.CLIENT_URL || "http://localhost:5173")
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);

module.exports = {
  nodeEnv,
  port: Number(process.env.PORT) || 5000,
  mongodbUri:
    process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/devops_taskflow",
  jwtSecret: jwtSecret || "dev-only-insecure-fallback-secret-change-me",
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || "7d",
  allowedOrigins,
};
