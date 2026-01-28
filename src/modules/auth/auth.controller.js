import { Router } from "express";
import { signup, createAuthor } from "./auth.service.js";
const router = Router();

router.post("/signup", async (req, res, next) => {
  const result = await signup(req.body);
  return res.status(201).json({ message: "Done signup", result });
});

router.post("/authors", async (req, res, next) => {
  try {
    const { name, nationality } = req.body;

    if (!name) {
      return res.status(400).json({
        message: "Name is required",
      });
    }

    const author = await createAuthor({ name, nationality });

    return res.status(201).json({
      acknowledged: true,
      insertedId: author._id,
    });
  } catch (error) {
    console.error("Error creating author:", error);
    return res.status(400).json({
      message: error.message,
      error: error.toString(),
    });
  }
});

export default router;
