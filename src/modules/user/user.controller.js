import { Router } from "express";
import { profile, insertLog } from "./user.service.js";
import { createCappedLogsCollection } from "../../DB/model/Logs.model.js";

const router = Router();

router.get("/", (req, res, next) => {
  const result = profile(req.query.id);
  return res.status(200).json({ message: "Profile", result });
});

router.post("/logs/capped", async (req, res, next) => {
  try {
    // Create the capped collection on first request
    await createCappedLogsCollection();

    const { message, level } = req.body;

    if (!message) {
      return res.status(400).json({
        message: "Message is required",
      });
    }

    const log = await insertLog({
      message,
      level: level || "info",
    });

    return res.status(201).json({
      acknowledged: true,
      insertedId: log._id,
    });
  } catch (error) {
    console.error("Error inserting log:", error);
    return res.status(400).json({
      message: error.message,
      error: error.toString(),
    });
  }
});

export default router;
