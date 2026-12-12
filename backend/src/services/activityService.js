const Activity = require("../models/Activity");

/**
 * Record a user/task activity event in MongoDB.
 */
async function recordActivity({ userId, taskId = null, action, summary, metadata = {} }) {
  try {
    return await Activity.create({
      user: userId,
      task: taskId,
      action,
      summary,
      metadata,
    });
  } catch (err) {
    // Activity logging should never break primary task operations.
    console.warn("[activity] Failed to record activity:", err.message);
    return null;
  }
}

module.exports = { recordActivity };
