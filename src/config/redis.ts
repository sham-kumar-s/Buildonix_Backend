import Redis from "ioredis";
import { env } from "./env";
import { logger } from "../utils/logger";

let client: Redis | null = null;

export function getRedis(): Redis | null {
  if (!env.REDIS_URL) return null;
  if (!client) {
    client = new Redis(env.REDIS_URL, { lazyConnect: true, maxRetriesPerRequest: 2 });
    client.on("error", (err) => logger.warn({ err }, "Redis error"));
  }
  return client;
}