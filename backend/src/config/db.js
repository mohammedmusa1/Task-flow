const mongoose = require("mongoose");
const env = require("./env");

/**
 * Establish a MongoDB connection using Mongoose.
 */
async function connectDB() {
  mongoose.set("strictQuery", true);

  const conn = await mongoose.connect(env.mongodbUri, {
    serverSelectionTimeoutMS: 5000,
  });

  console.log(
    `[db] MongoDB connected: ${conn.connection.host}/${conn.connection.name}`
  );
  return conn;
}

module.exports = { connectDB };
