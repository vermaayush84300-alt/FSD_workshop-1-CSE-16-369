import mongoose from "mongoose";

const connectDB = async () => {
  const { MONGO_URI, DB_NAME } = process.env;

  if (!MONGO_URI) {
    throw new Error("MONGO_URI is missing. Add it to backend/.env.");
  }

  if (!DB_NAME) {
    throw new Error("DB_NAME is missing. Add your MongoDB database name to backend/.env.");
  }

  try {
    await mongoose.connect(MONGO_URI, { dbName: DB_NAME });
    console.log(`MongoDB connected successfully (database: ${DB_NAME})`);
  } catch (error) {
    console.error("MongoDB connection failed:", error.message);
    throw error;
  }
};

export default connectDB;
