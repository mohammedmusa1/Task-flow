const mongoose = require("mongoose");
const app = require("./app");
const env = require("./config/env");
const { connectDB } = require("./config/db");

let server;

async function startServer() {
  try {
    await connectDB();
    server = app.listen(env.port, () => {
      console.log(
        `[server] API running in ${env.nodeEnv} mode on http://localhost:${env.port}`
      );
    });
  } catch (err) {
    console.error("[server] Failed to start:", err.message);
    process.exit(1);
  }
}

async function shutdown(signal) {
  console.log(`[server] Received ${signal}. Closing gracefully...`);
  if (server) {
    server.close(async () => {
      await mongoose.connection.close();
      process.exit(0);
    });
  } else {
    process.exit(0);
  }
}

process.on("SIGINT", () => shutdown("SIGINT"));
process.on("SIGTERM", () => shutdown("SIGTERM"));
process.on("unhandledRejection", (reason) => {
  console.error("[server] Unhandled Rejection:", reason);
});

startServer();
