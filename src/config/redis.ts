// Redis configuration (disabled - not needed for this simplified backend)
// Uncomment if you need caching functionality

/*
import Redis from "ioredis";
import { logger } from "../utils/logger";

let client: Redis | null = null;

export function getRedis(): Redis | null {
  return null; // Disabled
}
*/

export function getRedis() {
  return null;
}