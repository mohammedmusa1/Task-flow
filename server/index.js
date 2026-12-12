// DevOps dashboard Express backend.
// Serves the built React bundle (if present) and provides REST endpoints.
const express = require("express");
const cors = require("cors");
const path = require("path");
const fs = require("fs");
const { fileURLToPath } = require("url");

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

// In-memory task store
const tasks = [
  { id: "t1", title: "Audit IAM roles", status: "todo", priority: "high", assignee: "Ops" },
  { id: "t2", title: "Pin base images", status: "todo", priority: "medium", assignee: "Platform" },
  { id: "t3", title: "Rotate DB credentials", status: "in-progress", priority: "critical", assignee: "DBA" },
  { id: "t4", title: "Fix flaky pipeline", status: "in-progress", priority: "high", assignee: "CI" },
  { id: "t5", title: "Update runbooks", status: "done", priority: "low", assignee: "SRE" },
];

app.get("/api/tasks", (req, res) => {
  res.json(tasks);
});

app.post("/api/tasks", (req, res) => {
  const task = { id: `t${Date.now()}`, status: "todo", priority: "medium", ...req.body };
  tasks.push(task);
  res.status(201).json(task);
});

app.get("/api/stats", (req, res) => {
  const byStatus = tasks.reduce((acc, t) => ((acc[t.status] = (acc[t.status] || 0) + 1), acc), {});
  res.json({
    total: tasks.length,
    inProgress: byStatus["in-progress"] || 0,
    done: byStatus.done || 0,
    completion: tasks.length ? Math.round(((byStatus.done || 0) / tasks.length) * 100) : 0,
  });
});

// Serve client build if it exists
const distDir = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "dist");
app.use((req, res, next) => {
  if (!req.path.startsWith("/api")) {
    // SPA fallback
    if (req.method === "GET" && !path.extname(req.url.split("?")[0]))) {
      return res.sendFile(path.join(distDir, "index.html"));
    }
  }
  next();
});

app.use((req, res, next) => {
  if (!req.path.startsWith("/api")) {
    try {
      return res.sendFile(path.join(distDir, "index.html"));
    } catch {
      next();
    }
  } else {
    next();
  }
});

app.listen(PORT, () => {
  console.log(`DevOps dashboard server listening on port ${PORT}`);
});
