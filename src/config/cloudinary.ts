// Cloudinary configuration (disabled - not needed for this simplified backend)
// Uncomment and add CLOUDINARY_* env vars if you need image hosting

/*
import { v2 as cloudinary } from "cloudinary";
import { env } from "./env";

if (env.CLOUDINARY_CLOUD_NAME) {
  cloudinary.config({
    cloud_name: env.CLOUDINARY_CLOUD_NAME,
    api_key: env.CLOUDINARY_API_KEY,
    api_secret: env.CLOUDINARY_API_SECRET,
    secure: true,
  });
}

export { cloudinary };
*/

// Stub for now
export const cloudinary = {} as any;