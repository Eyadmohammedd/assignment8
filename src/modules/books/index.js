import { Router } from "express";
import {
  createIndex,
  createBook,
  createMultipleBooks,
  getBookByTitle,
  getBooksByYearRange,
  getBooksByGenre,
  getSkipLimitBooks,
  getYearIntegerBooks,
  getExcludeGenresBooks,
  updateBook,
  deleteBeforeYear,
  aggregateFilterSort,
  aggregateProject,
  aggregateUnwind,
  aggregateJoin
} from "./books.controller.js";

const router = Router();

// 4. Create index
router.post("/index", createIndex);

// 5. Insert one document
router.post("/", createBook);

// 6. Insert multiple documents
router.post("/batch", createMultipleBooks);

// 8. Update book
router.patch("/:title", updateBook);

// 9. Find by title
router.get("/title", getBookByTitle);

// 10. Find by year range
router.get("/year", getBooksByYearRange);

// 11. Find by genre
router.get("/genre", getBooksByGenre);

// 12. Skip and limit
router.get("/skip-limit", getSkipLimitBooks);

// 13. Find with year as integer
router.get("/year-integer", getYearIntegerBooks);

// 14. Find excluding genres
router.get("/exclude-genres", getExcludeGenresBooks);

// 15. Delete before year
router.delete("/before-year", deleteBeforeYear);

// 16. Aggregation - filter and sort
router.get("/aggregate1", aggregateFilterSort);

// 17. Aggregation - select fields
router.get("/aggregate2", aggregateProject);

// 18. Aggregation - unwind genres
router.get("/aggregate3", aggregateUnwind);

// 19. Aggregation - join with logs
router.get("/aggregate4", aggregateJoin);

export default router;
