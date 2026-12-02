import mongoose from "mongoose";

let isConnected;

export const createDBConn = async () => {
  if (isConnected) return;

  try {
    const DB_USERNAME = (process.env.DB_USERNAME || "").trim();
    const DB_PASSWORD = (process.env.DB_PASSWORD || "").trim();
    const rawUri = (process.env.MONGO_URI || "").trim().replace(/^["']|["']$/g, "");

    if (!rawUri) {
      throw new Error("MONGO_URI environment variable is missing");
    }

    const MONGO_URI = rawUri
      .replace("<db_username>", encodeURIComponent(DB_USERNAME))
      .replace("<db_password>", encodeURIComponent(DB_PASSWORD));

    const db = await mongoose.connect(MONGO_URI);
    isConnected = db.connections[0].readyState;
  } catch (err) {
    console.error("DB Connection Error:", err);
    throw err;
  }
};
