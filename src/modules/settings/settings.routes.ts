import { Router } from "express";
import { z } from "zod";
import { Settings } from "./settings.model";
import { asyncHandler } from "../../utils/asyncHandler";
import { ok } from "../../utils/ApiResponse";
import { authenticate, requireRole } from "../../middleware/auth";
import { validate } from "../../middleware/validate";

export const settingsRoutes = Router();

settingsRoutes.get("/:key", asyncHandler(async (req, res) => {
  const s = await Settings.findOne({ key: req.params.key });
  ok(res, s?.value ?? null);
}));

const upsert = z.object({ value: z.any() });
settingsRoutes.put("/:key", authenticate, requireRole("admin"), validate(upsert), asyncHandler(async (req, res) => {
  const s = await Settings.findOneAndUpdate({ key: req.params.key }, { value: req.body.value }, { upsert: true, new: true });
  ok(res, s, "Saved");
}));