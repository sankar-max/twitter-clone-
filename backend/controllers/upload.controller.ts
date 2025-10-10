import type { Request } from "express"
import multer, { type FileFilterCallback } from "multer"

const storage = multer.memoryStorage()

type FileFilterFunction = (
  req: Request,
  file: Express.Multer.File,
  cb: FileFilterCallback
) => void

const fileFilter: FileFilterFunction = (req, file, cb) => {
  // Example: allow only images
  if (file.mimetype.startsWith("image/")) {
    cb(null, true) // Accept the file
  } else {
    cb(new Error("Only image files are allowed!")) // Reject the file
  }
}
export const upload = multer({
  storage: storage,
  fileFilter,
  limits: { fieldSize: 5 * 1024 * 1024 },
})
