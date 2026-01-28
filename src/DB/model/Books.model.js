import mongoose from "mongoose";

const booksSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    author: {
      type: String,
      trim: true,
    },
    year: {
      type: Number,
    },
    genres: [String],
  },
  {
    timestamps: true,
  },
);

// Create index on title field
booksSchema.index({ title: 1 });

export const Book = mongoose.models.Book || mongoose.model("Book", booksSchema);
