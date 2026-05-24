import mongoose from "mongoose";
import { env } from "./env";
import { logger } from "../utils/logger";

export async function connectDB(): Promise<void> {
  if (!env.MONGODB_URI) {
    logger.warn("MongoDB URI not provided, skipping database connection");
    return;
  }
  
  mongoose.set("strictQuery", true);
  try {
    await mongoose.connect(env.MONGODB_URI, { autoIndex: env.NODE_ENV !== "production" });
    logger.info("MongoDB connected");
  } catch (err) {
    logger.error({ err }, "MongoDB connection failed - continuing without database");
    logger.warn("Some features may not work without database connection");
  }
}