import { Router } from "express";
import { authController } from "./auth.controller";
import { validate } from "../../middleware/validate";
import { authenticate } from "../../middleware/auth";
import { authLimiter } from "../../middleware/rateLimit";
import { asyncHandler } from "../../utils/asyncHandler";
import { loginDto, refreshDto, registerDto } from "./auth.dto";

export const authRoutes = Router();

authRoutes.post("/register", authLimiter, validate(registerDto), asyncHandler(authController.register));
authRoutes.post("/login", authLimiter, validate(loginDto), asyncHandler(authController.login));
authRoutes.post("/refresh", validate(refreshDto), asyncHandler(authController.refresh));
authRoutes.post("/logout", authenticate, asyncHandler(authController.logout));
authRoutes.get("/me", authenticate, asyncHandler(authController.me));