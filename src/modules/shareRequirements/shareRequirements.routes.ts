import { Router } from "express";
import { z } from "zod";
import { ShareRequirement } from "./shareRequirements.model";
import { ClientRepository } from "../clients/clients.repository";
import { asyncHandler } from "../../utils/asyncHandler";
import { ok, created } from "../../utils/ApiResponse";
import { ApiError } from "../../utils/ApiError";
import { validate } from "../../middleware/validate";
import { authenticate, requireRole } from "../../middleware/auth";
import { generateCustomId } from "../../utils/generateId";
import { paginationSchema } from "../../utils/pagination";

const createSchema = z.object({
  whatsappNumber: z.string().optional(),
  email: z.string().email(),
  name: z.string().max(160).optional(),
});

const updateStatusSchema = z.object({
  status: z.enum(["new", "shared", "completed"]).optional(),
});

export const shareRequirementRoutes = Router();

/**
 * POST /shareRequirements
 * Submit share requirement (public endpoint)
 * Automatically creates/links client
 */
shareRequirementRoutes.post(
  "/",
  validate(createSchema),
  asyncHandler(async (req, res) => {
    const { whatsappNumber, email, name } = req.body;

    // Find or create client
    const client = await ClientRepository.findOrCreateByEmail(email, name, "share");

    // Create share requirement
    const shareId = generateCustomId("SHR");
    const newShare = await ShareRequirement.create({
      shareId,
      clientId: client._id,
      whatsappNumber,
      email,
      name,
      status: "new",
    });

    // Populate client info
    const populated = await newShare.populate("clientId");
    created(res, populated, "Share requirement created successfully");
  })
);

/**
 * GET /shareRequirements
 * List all share requirements (admin only)
 */
shareRequirementRoutes.get(
  "/",
  authenticate,
  requireRole("admin"),
  asyncHandler(async (req, res) => {
    const q = paginationSchema.parse(req.query);
    const filter: Record<string, unknown> = {};

    if (q.q) {
      filter.$or = [
        { name: { $regex: q.q, $options: "i" } },
        { email: { $regex: q.q, $options: "i" } },
        { whatsappNumber: { $regex: q.q, $options: "i" } },
      ];
    }

    const [items, total] = await Promise.all([
      ShareRequirement.find(filter)
        .populate("clientId")
        .sort(q.sort ?? "-createdAt")
        .skip((q.page - 1) * q.limit)
        .limit(q.limit),
      ShareRequirement.countDocuments(filter),
    ]);

    ok(res, items, "OK", {
      pagination: { page: q.page, limit: q.limit, total, pages: Math.ceil(total / q.limit) },
    });
  })
);

/**
 * GET /shareRequirements/:id
 * Get share requirement detail (admin only)
 */
shareRequirementRoutes.get(
  "/:id",
  authenticate,
  requireRole("admin"),
  asyncHandler(async (req, res) => {
    const share = await ShareRequirement.findById(req.params.id).populate("clientId");
    if (!share) throw ApiError.notFound();
    ok(res, share);
  })
);

/**
 * PATCH /shareRequirements/:id
 * Update share requirement status (admin only)
 */
shareRequirementRoutes.patch(
  "/:id",
  authenticate,
  requireRole("admin"),
  validate(updateStatusSchema),
  asyncHandler(async (req, res) => {
    const share = await ShareRequirement.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    }).populate("clientId");
    if (!share) throw ApiError.notFound();
    ok(res, share, "Updated");
  })
);

/**
 * DELETE /shareRequirements/:id
 * Delete share requirement (admin only)
 */
shareRequirementRoutes.delete(
  "/:id",
  authenticate,
  requireRole("admin"),
  asyncHandler(async (req, res) => {
    const share = await ShareRequirement.findByIdAndDelete(req.params.id);
    if (!share) throw ApiError.notFound();
    ok(res, null, "Deleted");
  })
);
