import { Router } from "express";
import { z } from "zod";
import { Client } from "./clients.model";
import { ClientRepository } from "./clients.repository";
import { asyncHandler } from "../../utils/asyncHandler";
import { ok, created } from "../../utils/ApiResponse";
import { ApiError } from "../../utils/ApiError";
import { validate } from "../../middleware/validate";
import { authenticate, requireRole } from "../../middleware/auth";

const createSchema = z.object({
  email: z.string().email(),
  name: z.string().max(160).optional(),
  source: z.string().optional(),
});

const searchSchema = z.object({
  email: z.string().email(),
});

export const clientRoutes = Router();

/**
 * POST /clients
 * Create or get existing client (public endpoint for internal use)
 */
clientRoutes.post(
  "/",
  validate(createSchema),
  asyncHandler(async (req, res) => {
    const { email, name, source } = req.body;
    const client = await ClientRepository.findOrCreateByEmail(email, name, source);
    created(res, client, "Client created or retrieved");
  })
);

/**
 * GET /clients/search?email=...
 * Search client by email
 */
clientRoutes.get(
  "/search",
  validate(searchSchema),
  asyncHandler(async (req, res) => {
    const { email } = req.query as Record<string, string>;
    const client = await ClientRepository.findByEmail(email);
    if (!client) throw ApiError.notFound("Client not found");
    ok(res, client);
  })
);

/**
 * GET /clients/:id
 * Get client by ID (admin only)
 */
clientRoutes.get(
  "/:id",
  authenticate,
  requireRole("admin"),
  asyncHandler(async (req, res) => {
    const client = await Client.findById(req.params.id);
    if (!client) throw ApiError.notFound();
    ok(res, client);
  })
);

/**
 * GET /clients
 * List all clients (admin only)
 */
clientRoutes.get(
  "/",
  authenticate,
  requireRole("admin"),
  asyncHandler(async (req, res) => {
    const page = Math.max(1, Number(req.query.page) || 1);
    const limit = Math.min(100, Number(req.query.limit) || 12);
    const skip = (page - 1) * limit;

    const [items, total] = await Promise.all([
      Client.find().sort({ createdAt: -1 }).skip(skip).limit(limit),
      Client.countDocuments(),
    ]);

    ok(res, items, "OK", {
      pagination: { page, limit, total, pages: Math.ceil(total / limit) },
    });
  })
);
