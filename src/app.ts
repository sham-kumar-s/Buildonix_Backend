import express from "express";
import cors from "cors";
import helmet from "helmet";
import compression from "compression";
import cookieParser from "cookie-parser";
import morgan from "morgan";
import { env } from "./config/env";
import { apiLimiter } from "./middleware/rateLimit";
import { notFound, errorHandler } from "./middleware/error";
import { router } from "./routes";

export function createApp() {
  const app = express();

  app.set("trust proxy", 1);
  app.use(helmet());
  app.use(cors({ origin: env.CORS_ORIGIN.split(","), credentials: true }));
  app.use(compression());
  app.use(cookieParser());
  app.use(express.json({ limit: "2mb" }));
  app.use(express.urlencoded({ extended: true }));
  app.use(morgan(env.NODE_ENV === "development" ? "dev" : "combined"));

  app.get("/health", (_req, res) => res.json({ ok: true, uptime: process.uptime() }));
  
  // API Documentation at /api
  app.get("/api", (_req, res) => res.json({
    message: "Industrial Platform API",
    version: "1.0.0",
    endpoints: {
      auth: "/api/auth",
      feedbacks: "/api/feedbacks",
      enquiries: "/api/enquiries",
      clients: "/api/clients",
      shareRequirements: "/api/shareRequirements"
    }
  }));
  
  // Apply rate limiter only to /api routes
  app.use("/api", apiLimiter);
  app.use("/api", router);

  app.use(notFound);
  app.use(errorHandler);
  return app;
}