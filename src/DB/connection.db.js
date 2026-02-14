import { MongoClient } from "mongodb";

const { DB_URI, DB_NAME } = process.env;

let client = null;
let db = null;

export const authenticateDB = async () => {
  try {
    const insecureTls =
      String(process.env.DB_TLS_INSECURE ?? "").toLowerCase() === "true";
    if (insecureTls)
      console.warn(
        "DB_TLS_INSECURE is enabled — skipping TLS cert validation (INSECURE)",
      );
    const mongoOptions = insecureTls
      ? { tls: true, tlsAllowInvalidCertificates: true }
      : {};
    client = new MongoClient(DB_URI, mongoOptions);
    await client.connect();
    db = client.db(DB_NAME || "Blog");
    console.log("Connected to DB 😘");
    return db;
  } catch (error) {
    console.error("Failed to connect to MongoDB 😭", error);
    process.exit(1);
  }
};

export const getDb = () => {
  if (!db)
    throw new Error("Database not initialized. Call authenticateDB first.");
  return db;
};

export const getClient = () => client;

export default { authenticateDB, getDb, getClient };
