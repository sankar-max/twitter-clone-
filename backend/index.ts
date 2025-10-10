import express from "express"
import cors from "cors"
import { clerkMiddleware } from "@clerk/express"

import { ENV } from "./config/env"
import { connectDB } from "./config/db"

import userRoute from "./routes/user.route"
const app = express()

app.use(cors())
app.use(express.json())
app.use(clerkMiddleware())

app.use("/api/users", userRoute)
app.get("/about", (req, res) => {
  res.send("About Page")
})
app.get("/", (req, res) => res.send("Hello from server"))
connectDB()
app.listen(ENV.PORT, () =>
  console.log(`Server is running in PORT ${ENV.PORT}`, "🌪️")
)
