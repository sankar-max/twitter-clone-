import { createEnv } from "@t3-oss/env-core"
import dotenv from "dotenv"
import { z } from "zod"

dotenv.config()

export const ENV = createEnv({
  server: {
    PORT: z.string().min(1),
    NODE_ENV: z.string().min(1),
    MONGO_URL: z.string().min(1),
    CLERK_PUBLISHABLE_KEY: z.string().min(1),
    CLERK_SECRET_KEY: z.string().min(1),
    ARCJET_ENV: z.string().min(1),
    ARCJET_KEY: z.string().min(1),
    CLOUDINARY_CLOUD_NAME: z.string().min(1),
    CLOUDINARY_API_KEY: z.string().min(1),
  },
  runtimeEnv: process.env,
})
