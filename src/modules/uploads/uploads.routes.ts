import { Router } from "express";
import multer from "multer";
import { cloudinary } from "../../config/cloudinary";
import { authenticate, requireRole } from "../../middleware/auth";
import { asyncHandler } from "../../utils/asyncHandler";
import { ok } from "../../utils/ApiResponse";
import { ApiError } from "../../utils/ApiError";

const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 10 * 1024 * 1024 } });

export const uploadRoutes = Router();

uploadRoutes.post("/image", authenticate, requireRole("admin", "editor"), upload.single("file"),
  asyncHandler(async (req, res) => {
    if (!req.file) throw ApiError.badRequest("File required");
    const result = await new Promise<{ secure_url: string; public_id: string; width: number; height: number }>((resolve, reject) => {
      const stream = cloudinary.uploader.upload_stream({ folder: "industrial-platform", resource_type: "image" }, (err, r) => {
        if (err || !r) return reject(err ?? new Error("Upload failed"));
        resolve(r as never);
      });
      stream.end(req.file!.buffer);
    });
    ok(res, { url: result.secure_url, publicId: result.public_id, width: result.width, height: result.height });
  })
);

uploadRoutes.delete("/:publicId", authenticate, requireRole("admin"),
  asyncHandler(async (req, res) => {
    await cloudinary.uploader.destroy(decodeURIComponent(req.params.publicId));
    ok(res, null, "Deleted");
  })
);