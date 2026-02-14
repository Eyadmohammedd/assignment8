import { getDb } from "../connection.db.js";

const COLLECTION = "logs";

export const createCappedLogsCollection = async () => {
  const db = getDb();
  try {
    // Drop if exists
    await db
      .collection(COLLECTION)
      .drop()
      .catch(() => {});
    await db.createCollection(COLLECTION, {
      capped: true,
      size: 1048576,
      max: 100,
    });
    console.log("Capped logs collection created ✅");
  } catch (error) {
    console.error("Error creating capped collection:", error);
  }
};

const getCollection = () => getDb().collection(COLLECTION);

export const Logs = {
  insert: async (doc) => {
    const res = await getCollection().insertOne(doc);
    return { _id: res.insertedId, ...doc };
  },
  findOne: (q) => getCollection().findOne(q),
  collection: {
    raw: () => getCollection(),
    createIndex: (spec, opts) => getCollection().createIndex(spec, opts),
  },
};
