import mongoose from "mongoose";

let cached = global.mongoose;
if (!cached) {
  cached = global.mongoose = { conn: null, promise: null };
}

export const createDBConn = async () => {
  if (cached.conn && mongoose.connection.readyState === 1) {
    return cached.conn;
  }

  if (!cached.promise) {
    const DB_USERNAME = (process.env.DB_USERNAME || "").trim();
    const DB_PASSWORD = (process.env.DB_PASSWORD || "").trim();
    const rawUri = (process.env.MONGO_URI || "")
      .trim()
      .replace(/^["']|["']$/g, "");

    if (!rawUri) {
      throw new Error("MONGO_URI environment variable is missing");
    }

    const MONGO_URI = rawUri
      .replace("<db_username>", encodeURIComponent(DB_USERNAME))
      .replace("<db_password>", encodeURIComponent(DB_PASSWORD));

    cached.promise = mongoose
      .connect(MONGO_URI, { bufferCommands: false })
      .then((mongooseInstance) => mongooseInstance);
  }

  try {
    cached.conn = await cached.promise;
    return cached.conn;
  } catch (err) {
    cached.promise = null;
    console.error("DB Connection Error:", err);
    throw err;
  }
};
