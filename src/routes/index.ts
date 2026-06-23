import { Router } from "express";
import { authRoutes } from "../modules/auth/auth.routes";
import { clientRoutes } from "../modules/clients/clients.routes";
import { feedbackRoutes } from "../modules/feedbacks/feedbacks.routes";
import { enquiryRoutes } from "../modules/enquiries/enquiries.routes";
import { shareRequirementRoutes } from "../modules/shareRequirements/shareRequirements.routes";

export const router = Router();
router.use("/auth", authRoutes);
router.use("/clients", clientRoutes);
router.use("/feedbacks", feedbackRoutes);
router.use("/enquiries", enquiryRoutes);
router.use("/shareRequirements", shareRequirementRoutes);