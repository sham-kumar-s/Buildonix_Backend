import type { Response } from "express";

export interface Pagination { page: number; limit: number; total: number; pages: number }

export function ok<T>(res: Response, data: T, message = "OK", meta?: { pagination?: Pagination }) {
  return res.status(200).json({ success: true, message, data, meta });
}
export function created<T>(res: Response, data: T, message = "Created") {
  return res.status(201).json({ success: true, message, data });
}
export function noContent(res: Response) {
  return res.status(204).send();
}