import { Book } from "../../DB/model/Books.model.js";
import { Logs } from "../../DB/model/Logs.model.js";
import mongoose from "mongoose";

// 5. Insert one document
export const createBookService = async (bookData) => {
  return await Book.create(bookData);
};

// 6. Insert multiple documents
export const createMultipleBooksService = async (booksData) => {
  return await Book.insertMany(booksData);
};

// 9. Find by title
export const findByTitleService = async (title) => {
  return await Book.findOne({ title });
};

// 10. Find by year range
export const findByYearRangeService = async (from, to) => {
  return await Book.find({ year: { $gte: from, $lte: to } });
};

// 11. Find by genre
export const findByGenreService = async (genre) => {
  return await Book.find({ genres: { $in: [genre] } });
};

// 12. Skip and limit with sort
export const skipLimitService = async (skip, limit) => {
  return await Book.find().skip(skip).limit(limit).sort({ year: -1 });
};

// 13. Find with year as integer
export const findByYearIntegerService = async () => {
  return await Book.find({ year: { $type: "int" } });
};

// 14. Find excluding genres
export const findExcludeGenresService = async (excludeGenres) => {
  return await Book.find({ genres: { $nin: excludeGenres } });
};

// 8. Update book
export const updateBookService = async (title, updateData) => {
  return await Book.findOneAndUpdate({ title }, updateData, { new: true });
};

// 15. Delete before year
export const deleteBeforeYearService = async (year) => {
  return await Book.deleteMany({ year: { $lt: year } });
};

// 16. Aggregation - filter and sort
export const aggregateFilterSortService = async () => {
  return await Book.aggregate([
    { $match: { year: { $gt: 2000 } } },
    { $sort: { year: -1 } },
  ]);
};

// 17. Aggregation - select fields
export const aggregateProjectService = async () => {
  return await Book.aggregate([
    { $match: { year: { $gt: 2000 } } },
    { $project: { title: 1, author: 1, year: 1, _id: 0 } },
  ]);
};

// 18. Aggregation - unwind genres
export const aggregateUnwindService = async () => {
  return await Book.aggregate([
    { $unwind: "$genres" },
    { $project: { title: 1, genre: "$genres" } },
  ]);
};

// 19. Aggregation - join with logs
export const aggregateJoinService = async () => {
  return await Book.aggregate([
    {
      $lookup: {
        from: "logs",
        localField: "_id",
        foreignField: "book_id",
        as: "logs_details",
      },
    },
    { $project: { title: 1, author: 1, year: 1, logs_details: 1 } },
  ]);
};

// 4. Create index
export const createIndexService = async () => {
  try {
    await Book.collection.createIndex({ title: 1 });
    return { acknowledged: true, message: "Index created" };
  } catch (error) {
    return { acknowledged: false, error: error.message };
  }
};
