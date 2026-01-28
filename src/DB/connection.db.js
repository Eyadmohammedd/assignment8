import mongoose from "mongoose";

const { DB_URI } = process.env;

export const authenticateDB = async () => {
  try {
    await mongoose.connect(DB_URI, {
      dbName: process.env.DB_NAME || "Blog",
    });
    console.log("Connected to DB 😘");
    return mongoose.connection;
  } catch (error) {
    console.error("Failed to connect to MongoDB 😭", error);
    process.exit(1);
  }
};

export default mongoose;
