// types/env.d.ts
declare namespace NodeJS {
  interface ProcessEnv {
    PORT?: string
    NODE_ENV?: "development" | "production" | "test"
    CLERK_PUBLISHABLE_KEY?: string
    CLERK_SECRET_KEY?: string
    MONGO_URL?: string
    ARCJET_ENV?: "development" | "production" | "test"
    ARCJET_KEY?: string
    CLOUDINARY_CLOUD_NAME?: string
    CLOUDINARY_API_KEY?: string
    CLOUDINARY_API_SECRET?: string
  }
}
