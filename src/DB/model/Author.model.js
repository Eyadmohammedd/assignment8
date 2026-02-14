import { getDb } from "../connection.db.js";

const COLLECTION = "authors";

const getCollection = () => getDb().collection(COLLECTION);

export const Author = {
  create: async (doc) => {
    const res = await getCollection().insertOne(doc);
    return { _id: res.insertedId, ...doc };
  },
  findOne: (q) => getCollection().findOne(q),
  collection: () => getCollection(),
};
