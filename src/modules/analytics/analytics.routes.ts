import { Router } from "express";
import { authenticate, requireRole } from "../../middleware/auth";
import { asyncHandler } from "../../utils/asyncHandler";
import { ok } from "../../utils/ApiResponse";
import { Project } from "../projects/projects.model";
import { Blog } from "../blogs/blogs.model";
import { Service } from "../services/services.model";
import { Lead } from "../leads/leads.model";

export const analyticsRoutes = Router();

analyticsRoutes.get("/overview", authenticate, requireRole("admin", "editor"), asyncHandler(async (_req, res) => {
  const [services, projects, blogs, leads, leadsByStatus] = await Promise.all([
    Service.countDocuments(), Project.countDocuments(), Blog.countDocuments(), Lead.countDocuments(),
    Lead.aggregate([{ $group: { _id: "$status", count: { $sum: 1 } } }]),
  ]);
  ok(res, { services, projects, blogs, leads, leadsByStatus });
}));