import { Router } from "express";
import { z } from "zod";
import { Enquiry } from "./enquiries.model";
import { ClientRepository } from "../clients/clients.repository";
import { asyncHandler } from "../../utils/asyncHandler";
import { ok, created } from "../../utils/ApiResponse";
import { ApiError } from "../../utils/ApiError";
import { validate } from "../../middleware/validate";
import { authenticate, requireRole } from "../../middleware/auth";
import { generateCustomId } from "../../utils/generateId";
import { paginationSchema } from "../../utils/pagination";

const createSchema = z.object({
  firstName: z.string().min(2).max(80),
  lastName: z.string().min(2).max(80),
  email: z.string().email(),
  phone: z.string().min(7).max(30),
  projectType: z.string().min(1).max(50),
  message: z.string().min(10).max(5000),
});

const updateStatusSchema = z.object({
  status: z.enum(["new", "contacted", "qualified", "won", "lost"]).optional(),
});

export const enquiryRoutes = Router();

/**
 * POST /enquiries
 * Submit enquiry (public endpoint)
 * Automatically creates/links client
 */
enquiryRoutes.post(
  "/",
  validate(createSchema),
  asyncHandler(async (req, res) => {
    const { firstName, lastName, email, phone, projectType, message } = req.body;

    // Find or create client
    const client = await ClientRepository.findOrCreateByEmail(
      email,
      `${firstName} ${lastName}`,
      "enquiry"
    );

    // Create enquiry
    const enquiryId = generateCustomId("ENQ");
    const newEnquiry = await Enquiry.create({
      enquiryId,
      clientId: client._id,
      firstName,
      lastName,
      email,
      phone,
      projectType,
      message,
      status: "new",
    });

    // Populate client info
    const populated = await newEnquiry.populate("clientId");
    created(res, populated, "Thank you for your enquiry! We'll be in touch soon.");
  })
);

/**
 * GET /enquiries
 * List all enquiries (admin only)
 */
enquiryRoutes.get(
  "/",
  authenticate,
  requireRole("admin"),
  asyncHandler(async (req, res) => {
    const q = paginationSchema.parse(req.query);
    const filter: Record<string, unknown> = {};

    if (q.q) {
      filter.$or = [
        { firstName: { $regex: q.q, $options: "i" } },
        { lastName: { $regex: q.q, $options: "i" } },
        { email: { $regex: q.q, $options: "i" } },
        { phone: { $regex: q.q, $options: "i" } },
        { message: { $regex: q.q, $options: "i" } },
      ];
    }

    const [items, total] = await Promise.all([
      Enquiry.find(filter)
        .populate("clientId")
        .sort(q.sort ?? "-createdAt")
        .skip((q.page - 1) * q.limit)
        .limit(q.limit),
      Enquiry.countDocuments(filter),
    ]);

    ok(res, items, "OK", {
      pagination: { page: q.page, limit: q.limit, total, pages: Math.ceil(total / q.limit) },
    });
  })
);

/**
 * GET /enquiries/:id
 * Get enquiry detail (admin only)
 */
enquiryRoutes.get(
  "/:id",
  authenticate,
  requireRole("admin"),
  asyncHandler(async (req, res) => {
    const enquiry = await Enquiry.findById(req.params.id).populate("clientId");
    if (!enquiry) throw ApiError.notFound();
    ok(res, enquiry);
  })
);

/**
 * PATCH /enquiries/:id
 * Update enquiry status (admin only)
 */
enquiryRoutes.patch(
  "/:id",
  authenticate,
  requireRole("admin"),
  validate(updateStatusSchema),
  asyncHandler(async (req, res) => {
    const enquiry = await Enquiry.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    }).populate("clientId");
    if (!enquiry) throw ApiError.notFound();
    ok(res, enquiry, "Updated");
  })
);

/**
 * DELETE /enquiries/:id
 * Delete enquiry (admin only)
 */
enquiryRoutes.delete(
  "/:id",
  authenticate,
  requireRole("admin"),
  asyncHandler(async (req, res) => {
    const enquiry = await Enquiry.findByIdAndDelete(req.params.id);
    if (!enquiry) throw ApiError.notFound();
    ok(res, null, "Deleted");
  })
);
