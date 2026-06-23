import type { Request, Response, NextFunction } from "express";

// Cache middleware disabled - not needed for this simplified backend
// Redis caching can be added back if needed by uncommenting and configuring redis

export const cache = (ttlSeconds = 60) =>
  async (req: Request, res: Response, next: NextFunction) => {
    // Caching disabled - pass through
    next();
  };