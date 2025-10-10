import express from "express"
import {
 createPost,
  deletePost,
  getPostById,
  getPosts,
  getUserPosts,
  likePost,
} from "../controllers/post.controller"
import { protectRoute } from "../middleware/auth.middleware"
import { upload } from "../controllers/upload.controller"

const router = express.Router()

router.get("/", getPosts)
router.get("/:postId", getPostById)
router.get("/user/userName", getUserPosts)

router.post("/", protectRoute, upload.single("image"), createPost)
router.post("/:postId/like", protectRoute, likePost)
router.delete("/:postId", protectRoute, deletePost) 

export default router
