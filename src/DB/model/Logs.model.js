import mongoose from "mongoose";

const logsSchema = new mongoose.Schema({
  message: {
    type: String,
    required: true,
  },
  level: {
    type: String,
    enum: ["info", "warn", "error"],
    default: "info",
  },
  timestamp: {
    type: Date,
    default: Date.now,
  },
});

// Create capped collection for logs
export const createCappedLogsCollection = async () => {
  const connection = mongoose.connection;

  try {
    // Drop collection if it exists
    await connection
      .collection("logs")
      .drop()
      .catch(() => {});

    // Create capped collection (1MB size limit)
    await connection.createCollection("logs", {
      capped: true,
      size: 1048576, // 1MB in bytes
      max: 100, // Optional: max number of documents
    });

    console.log("Capped logs collection created ✅");
  } catch (error) {
    console.error("Error creating capped collection:", error);
  }
};

export const Logs = mongoose.models.Logs || mongoose.model("Logs", logsSchema);
