import { Router } from "express";
import { z } from "zod";
import { Feedback } from "./feedbacks.model";
import { ClientRepository } from "../clients/clients.repository";
import { asyncHandler } from "../../utils/asyncHandler";
import { ok, created } from "../../utils/ApiResponse";
import { ApiError } from "../../utils/ApiError";
import { validate } from "../../middleware/validate";
import { authenticate, requireRole } from "../../middleware/auth";
import { generateCustomId } from "../../utils/generateId";
import { paginationSchema } from "../../utils/pagination";

const createSchema = z.object({
  rating: z.number().int().min(1).max(5),
  name: z.string().min(2).max(160),
  email: z.string().email(),
  feedback: z.string().min(10).max(5000),
});

const updateStatusSchema = z.object({
  status: z.enum(["new", "read", "resolved"]).optional(),
});

export const feedbackRoutes = Router();

/**
 * POST /feedbacks
 * Submit feedback (public endpoint)
 * Automatically creates/links client
 */
feedbackRoutes.post(
  "/",
  validate(createSchema),
  asyncHandler(async (req, res) => {
    const { rating, name, email, feedback } = req.body;

    // Find or create client
    const client = await ClientRepository.findOrCreateByEmail(email, name, "feedback");

    // Create feedback
    const feedbackId = generateCustomId("FDB");
    const newFeedback = await Feedback.create({
      feedbackId,
      clientId: client._id,
      rating,
      name,
      email,
      feedback,
      status: "new",
    });

    // Populate client info
    const populated = await newFeedback.populate("clientId");
    created(res, populated, "Thank you for your feedback!");
  })
);

/**
 * GET /feedbacks
 * List all feedbacks (admin only)
 */
feedbackRoutes.get(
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
        { feedback: { $regex: q.q, $options: "i" } },
      ];
    }

    const [items, total] = await Promise.all([
      Feedback.find(filter)
        .populate("clientId")
        .sort(q.sort ?? "-createdAt")
        .skip((q.page - 1) * q.limit)
        .limit(q.limit),
      Feedback.countDocuments(filter),
    ]);

    ok(res, items, "OK", {
      pagination: { page: q.page, limit: q.limit, total, pages: Math.ceil(total / q.limit) },
    });
  })
);

/**
 * GET /feedbacks/:id
 * Get feedback detail (admin only)
 */
feedbackRoutes.get(
  "/:id",
  authenticate,
  requireRole("admin"),
  asyncHandler(async (req, res) => {
    const feedback = await Feedback.findById(req.params.id).populate("clientId");
    if (!feedback) throw ApiError.notFound();
    ok(res, feedback);
  })
);

/**
 * PATCH /feedbacks/:id
 * Update feedback status (admin only)
 */
feedbackRoutes.patch(
  "/:id",
  authenticate,
  requireRole("admin"),
  validate(updateStatusSchema),
  asyncHandler(async (req, res) => {
    const feedback = await Feedback.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    }).populate("clientId");
    if (!feedback) throw ApiError.notFound();
    ok(res, feedback, "Updated");
  })
);

/**
 * DELETE /feedbacks/:id
 * Delete feedback (admin only)
 */
feedbackRoutes.delete(
  "/:id",
  authenticate,
  requireRole("admin"),
  asyncHandler(async (req, res) => {
    const feedback = await Feedback.findByIdAndDelete(req.params.id);
    if (!feedback) throw ApiError.notFound();
    ok(res, null, "Deleted");
  })
);
