import type { Request, Response } from "express";
import { authService } from "./auth.service";
import { ok, created } from "../../utils/ApiResponse";
import { ApiError } from "../../utils/ApiError";

export const authController = {
  register: async (req: Request, res: Response) => created(res, await authService.register(req.body)),
  login: async (req: Request, res: Response) => ok(res, await authService.login(req.body), "Logged in"),
  refresh: async (req: Request, res: Response) => ok(res, await authService.refresh(req.body.refreshToken)),
  logout: async (req: Request, res: Response) => {
    if (!req.user) throw ApiError.unauthorized();
    await authService.logout(req.user.sub);
    return ok(res, null, "Logged out");
  },
  me: async (req: Request, res: Response) => ok(res, req.user),
};