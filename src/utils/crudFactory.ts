import type { Model, FilterQuery } from "mongoose";
import { Router } from "express";
import { asyncHandler } from "./asyncHandler";
import { ok, created, noContent } from "./ApiResponse";
import { ApiError } from "./ApiError";
import { paginationSchema } from "./pagination";
import { authenticate, requireRole } from "../middleware/auth";
import { validate } from "../middleware/validate";
import type { ZodSchema } from "zod";

interface CrudOptions<T> {
  model: Model<T>;
  createSchema: ZodSchema;
  updateSchema: ZodSchema;
  searchFields?: string[];
  lookupField?: "slug" | "_id";
  adminRoles?: string[];
  populate?: string[];
}

export function crudRouter<T>(opts: CrudOptions<T>) {
  const r = Router();
  const { model, createSchema, updateSchema, searchFields = [], lookupField = "slug",
    adminRoles = ["admin", "editor"], populate = [] } = opts;

  r.get("/", asyncHandler(async (req, res) => {
    const q = paginationSchema.parse(req.query);
    const filter: FilterQuery<T> = {};
    if (q.q && searchFields.length) {
      // @ts-expect-error dynamic
      filter.$or = searchFields.map((f) => ({ [f]: { $regex: q.q, $options: "i" } }));
    }
    const sort = q.sort ?? "-createdAt";
    const [items, total] = await Promise.all([
      populate.reduce((qq, p) => qq.populate(p), model.find(filter).sort(sort).skip((q.page - 1) * q.limit).limit(q.limit)),
      model.countDocuments(filter),
    ]);
    ok(res, items, "OK", { pagination: { page: q.page, limit: q.limit, total, pages: Math.ceil(total / q.limit) } });
  }));

  r.get("/:key", asyncHandler(async (req, res) => {
    const item = await populate.reduce(
      (qq, p) => qq.populate(p),
      model.findOne({ [lookupField]: req.params.key } as FilterQuery<T>),
    );
    if (!item) throw ApiError.notFound();
    ok(res, item);
  }));

  r.post("/", authenticate, requireRole(...adminRoles), validate(createSchema),
    asyncHandler(async (req, res) => created(res, await model.create(req.body))));

  r.patch("/:id", authenticate, requireRole(...adminRoles), validate(updateSchema),
    asyncHandler(async (req, res) => {
      const item = await model.findByIdAndUpdate(req.params.id, req.body, { new: true });
      if (!item) throw ApiError.notFound();
      ok(res, item, "Updated");
    }));

  r.delete("/:id", authenticate, requireRole("admin"),
    asyncHandler(async (req, res) => {
      const item = await model.findByIdAndDelete(req.params.id);
      if (!item) throw ApiError.notFound();
      noContent(res);
    }));

  return r;
}