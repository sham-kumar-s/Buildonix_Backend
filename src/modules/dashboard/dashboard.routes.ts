import { Router } from "express";
import { authenticate, requireRole } from "../../middleware/auth";
import { asyncHandler } from "../../utils/asyncHandler";
import { ok } from "../../utils/ApiResponse";
import { Lead } from "../leads/leads.model";
import { Project } from "../projects/projects.model";
import { Blog } from "../blogs/blogs.model";

export const dashboardRoutes = Router();

dashboardRoutes.get("/", authenticate, requireRole("admin", "editor"), asyncHandler(async (_req, res) => {
  const [recentLeads, latestProjects, latestBlogs] = await Promise.all([
    Lead.find().sort("-createdAt").limit(5),
    Project.find({ isPublished: true }).sort("-createdAt").limit(5),
    Blog.find({ isPublished: true }).sort("-publishedAt").limit(5),
  ]);
  ok(res, { recentLeads, latestProjects, latestBlogs });
}));