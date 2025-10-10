import express from "express"
import {
  getAuthenticatedUser,
  getUserProfileByUsername,
  syncAuthenticatedUserToDatabase,
  updateUserProfile,
  followUserById,
} from "../controllers/user.controller"
import { protectRoute } from "../middleware/auth.middleware"

const userRouter = express.Router()

// Route to get a user's public profile by username
userRouter.get("/profile/:username", getUserProfileByUsername)

// Route to sync the currently authenticated user to the database
userRouter.get("/sync", protectRoute, syncAuthenticatedUserToDatabase)

// Route to get the authenticated user's profile (private)
userRouter.get("/me", protectRoute, getAuthenticatedUser)

// Route to update the authenticated user's profile
userRouter.put("/profile", protectRoute, updateUserProfile)

// Route to follow another user by their user ID
userRouter.post("/follow/:targetUserId", protectRoute, followUserById)

export default userRouter
