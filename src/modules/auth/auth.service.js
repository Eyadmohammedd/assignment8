import { Author } from "../../DB/model/Author.model.js";

export const signup = async (inputs) => {
  return result;
};

export const createAuthor = async (authorData) => {
  const author = await Author.create(authorData);
  return author;
};
