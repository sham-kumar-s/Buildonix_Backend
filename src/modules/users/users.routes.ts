import { Router } from "express";
import { z } from "zod";
import { User } from "../auth/auth.model";
import { asyncHandler } from "../../utils/asyncHandler";
import { ok } from "../../utils/ApiResponse";
import { ApiError } from "../../utils/ApiError";
import { authenticate, requireRole } from "../../middleware/auth";
import { validate } from "../../middleware/validate";
import { paginationSchema } from "../../utils/pagination";

export const userRoutes = Router();

userRoutes.get("/", authenticate, requireRole("admin"), asyncHandler(async (req, res) => {
  const q = paginationSchema.parse(req.query);
  const filter: Record<string, unknown> = {};
  if (q.q) filter.$or = ["name", "email"].map((f) => ({ [f]: { $regex: q.q, $options: "i" } }));
  const [items, total] = await Promise.all([
    User.find(filter).sort(q.sort ?? "-createdAt").skip((q.page - 1) * q.limit).limit(q.limit),
    User.countDocuments(filter),
  ]);
  ok(res, items, "OK", { pagination: { page: q.page, limit: q.limit, total, pages: Math.ceil(total / q.limit) } });
}));

const updateUser = z.object({
  name: z.string().min(2).optional(),
  role: z.enum(["admin", "editor", "user"]).optional(),
  isActive: z.boolean().optional(),
});

userRoutes.patch("/:id", authenticate, requireRole("admin"), validate(updateUser), asyncHandler(async (req, res) => {
  const u = await User.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!u) throw ApiError.notFound();
  ok(res, u, "Updated");
}));