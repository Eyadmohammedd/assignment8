import {
  createBookService,
  createMultipleBooksService,
  findByTitleService,
  findByYearRangeService,
  findByGenreService,
  skipLimitService,
  findByYearIntegerService,
  findExcludeGenresService,
  updateBookService,
  deleteBeforeYearService,
  aggregateFilterSortService,
  aggregateProjectService,
  aggregateUnwindService,
  aggregateJoinService,
  createIndexService,
} from "./books.service.js";

// 4. Create index
export const createIndex = async (req, res) => {
  try {
    const result = await createIndexService();
    return res.status(201).json(result);
  } catch (error) {
    console.error("Error creating index:", error);
    return res.status(400).json({ message: error.message });
  }
};

// 5. Insert one document
export const createBook = async (req, res) => {
  try {
    const { title, author, year, genres } = req.body;

    if (!title) {
      return res.status(400).json({ message: "Title is required" });
    }

    const book = await createBookService({ title, author, year, genres });

    res.status(201).json({
      acknowledged: true,
      insertedId: book._id,
    });
  } catch (error) {
    console.error("Error creating book:", error);
    res.status(400).json({ message: error.message });
  }
};

// 6. Insert multiple documents
export const createMultipleBooks = async (req, res) => {
  try {
    const booksData = req.body;

    if (!Array.isArray(booksData) || booksData.length === 0) {
      return res.status(400).json({ message: "Array of books is required" });
    }

    const books = await createMultipleBooksService(booksData);

    res.status(201).json({
      acknowledged: true,
      insertedIds: books.map((b) => b._id),
    });
  } catch (error) {
    console.error("Error creating books:", error);
    res.status(400).json({ message: error.message });
  }
};

// 9. Find by title
export const getBookByTitle = async (req, res) => {
  try {
    const { title } = req.query;

    if (!title) {
      return res
        .status(400)
        .json({ message: "Title query parameter is required" });
    }

    const book = await findByTitleService(title);

    if (!book) {
      return res.status(404).json({ message: "Book not found" });
    }

    res.status(200).json(book);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// 10. Find by year range
export const getBooksByYearRange = async (req, res) => {
  try {
    const { from, to } = req.query;

    if (!from || !to) {
      return res
        .status(400)
        .json({ message: "From and to query parameters are required" });
    }

    const books = await findByYearRangeService(parseInt(from), parseInt(to));

    res.status(200).json(books);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// 11. Find by genre
export const getBooksByGenre = async (req, res) => {
  try {
    const { genre } = req.query;

    if (!genre) {
      return res
        .status(400)
        .json({ message: "Genre query parameter is required" });
    }

    const books = await findByGenreService(genre);

    res.status(200).json(books);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// 12. Skip and limit
export const getSkipLimitBooks = async (req, res) => {
  try {
    const skip = parseInt(req.query.skip) || 2;
    const limit = parseInt(req.query.limit) || 3;

    const books = await skipLimitService(skip, limit);

    res.status(200).json(books);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// 13. Find with year as integer
export const getYearIntegerBooks = async (req, res) => {
  try {
    const books = await findByYearIntegerService();
    res.status(200).json(books);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// 14. Find excluding genres
export const getExcludeGenresBooks = async (req, res) => {
  try {
    const excludeGenres = req.query.genres
      ? req.query.genres.split(",")
      : ["Horror", "Science Fiction"];

    const books = await findExcludeGenresService(excludeGenres);

    res.status(200).json(books);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// 8. Update book
export const updateBook = async (req, res) => {
  try {
    const { title } = req.params;
    const updateData = req.body;

    const book = await updateBookService(title, updateData);

    if (!book) {
      return res.status(404).json({ message: "Book not found" });
    }

    res.status(200).json({
      acknowledged: true,
      matchedCount: 1,
      modifiedCount: 1,
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// 15. Delete before year
export const deleteBeforeYear = async (req, res) => {
  try {
    const { year } = req.query;

    if (!year) {
      return res
        .status(400)
        .json({ message: "Year query parameter is required" });
    }

    const result = await deleteBeforeYearService(parseInt(year));

    res.status(200).json({
      acknowledged: true,
      deletedCount: result.deletedCount,
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// 16. Aggregation - filter and sort
export const aggregateFilterSort = async (req, res) => {
  try {
    const books = await aggregateFilterSortService();
    res.status(200).json(books);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// 17. Aggregation - select fields
export const aggregateProject = async (req, res) => {
  try {
    const books = await aggregateProjectService();
    res.status(200).json(books);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// 18. Aggregation - unwind genres
export const aggregateUnwind = async (req, res) => {
  try {
    const books = await aggregateUnwindService();
    res.status(200).json(books);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// 19. Aggregation - join with logs
export const aggregateJoin = async (req, res) => {
  try {
    const books = await aggregateJoinService();
    res.status(200).json(books);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};
