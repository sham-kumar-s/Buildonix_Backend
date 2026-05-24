import { Router } from "express";
import { z } from "zod";
import { Lead } from "./leads.model";
import { asyncHandler } from "../../utils/asyncHandler";
import { ok, created } from "../../utils/ApiResponse";
import { ApiError } from "../../utils/ApiError";
import { validate } from "../../middleware/validate";
import { authenticate, requireRole } from "../../middleware/auth";
import { paginationSchema } from "../../utils/pagination";

const create = z.object({
  name: z.string().min(2).max(120),
  email: z.string().email(),
  phone: z.string().max(30).optional(),
  company: z.string().max(160).optional(),
  service: z.string().max(160).optional(),
  message: z.string().min(5).max(2000),
  source: z.string().optional(),
});
const update = z.object({
  status: z.enum(["new", "contacted", "qualified", "won", "lost"]).optional(),
  notes: z.string().max(2000).optional(),
});

export const leadRoutes = Router();

leadRoutes.post("/", validate(create), asyncHandler(async (req, res) => created(res, await Lead.create(req.body), "Inquiry received")));

leadRoutes.get("/", authenticate, requireRole("admin", "editor"), asyncHandler(async (req, res) => {
  const q = paginationSchema.parse(req.query);
  const filter: Record<string, unknown> = {};
  if (q.q) filter.$or = ["name", "email", "company", "message"].map((f) => ({ [f]: { $regex: q.q, $options: "i" } }));
  const [items, total] = await Promise.all([
    Lead.find(filter).sort(q.sort ?? "-createdAt").skip((q.page - 1) * q.limit).limit(q.limit),
    Lead.countDocuments(filter),
  ]);
  ok(res, items, "OK", { pagination: { page: q.page, limit: q.limit, total, pages: Math.ceil(total / q.limit) } });
}));

leadRoutes.patch("/:id", authenticate, requireRole("admin", "editor"), validate(update), asyncHandler(async (req, res) => {
  const lead = await Lead.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!lead) throw ApiError.notFound();
  ok(res, lead, "Updated");
}));

leadRoutes.delete("/:id", authenticate, requireRole("admin"), asyncHandler(async (req, res) => {
  const lead = await Lead.findByIdAndDelete(req.params.id);
  if (!lead) throw ApiError.notFound();
  ok(res, null, "Deleted");
}));