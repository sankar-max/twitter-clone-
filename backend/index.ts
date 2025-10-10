import express, {
  type NextFunction,
  type Request,
  type Response,
} from "express"
import cors from "cors"
import { clerkMiddleware } from "@clerk/express"

import { ENV } from "./config/env"
import { connectDB } from "./config/db"

import userRoute from "./routes/user.route"
import postRoute from "./routes/post.route"
import { arcjetMiddleware } from "./middleware/arcjet.middleware"
const app = express()

app.use(cors())
app.use(express.json())
app.use(clerkMiddleware())
app.use(arcjetMiddleware)

app.use("/api/users", userRoute)
app.use("/api/posts", postRoute)

app.use((err: any, req: Request, res: Response, next: NextFunction) => {
  console.error("Internal Server Error:", err)

  const statusCode = err.statusCode || 500
  const message = err.message || "Something went wrong"

  res.status(statusCode).json({
    success: false,
    message,
    error: process.env.NODE_ENV === "development" ? err.stack : undefined,
  })
})

app.get("/", (req, res) => res.send("Hello from server"))
connectDB()
app.listen(ENV.PORT, () =>
  console.log(`Server is running in PORT ${ENV.PORT}`, "🌪️")
)

const startServer = async () => {
  try {
    await connectDB()
    if (ENV.NODE_ENV !== "production") {
      app.listen(ENV.PORT, () =>
        console.log("Server is running on PORT:", ENV.PORT)
      )
    }
  } catch (error) {
    console.error("Failed to start server", error)
    process.exit(1)
  }
}
