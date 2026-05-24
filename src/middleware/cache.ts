import type { Request, Response, NextFunction } from "express";
import { getRedis } from "../config/redis";

export const cache = (ttlSeconds = 60) =>
  async (req: Request, res: Response, next: NextFunction) => {
    const redis = getRedis();
    if (!redis || req.method !== "GET") return next();
    const key = `cache:${req.originalUrl}`;
    try {
      const cached = await redis.get(key);
      if (cached) return res.status(200).json(JSON.parse(cached));
      const json = res.json.bind(res);
      res.json = (body: unknown) => {
        redis.setex(key, ttlSeconds, JSON.stringify(body)).catch(() => undefined);
        return json(body);
      };
    } catch {/* ignore cache errors */}
    next();
  };