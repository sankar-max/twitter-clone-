import { getAuth } from "@clerk/express"
import expressAsyncHandler from "express-async-handler"
import Comment from "../models/comment.modal"
import Post from "../models/post.modal"
import User from "../models/user.modal"
import Notification from "../models/notification.modal"

export const getComments = expressAsyncHandler(async (req, res) => {
  const { postId } = req.params

  const comments = await Comment.find({ post: postId })
    .sort({ createdAt: -1 })
    .populate("user", "username firstName lastName profilePicture")

  res.status(200).json({ comments })
})

export const createComment = expressAsyncHandler(async (req, res) => {
  const { userId } = getAuth(req)
  const { postId } = req.params
  const { content } = req.body

  if (!content || content.trim() === "") {
    res.status(400).json({ error: "Comment content is required" })
    return
  }

  const user = await User.findOne({ clerkId: userId })
  const post = await Post.findById(postId)

  if (!user || !post) {
    res.status(404).json({ error: "User or post not found" })
    return
  }

  const comment = await Comment.create({
    user: user._id,
    post: postId,
    content,
  })

  // link the comment to the post
  await Post.findByIdAndUpdate(postId, {
    $push: { comments: comment._id },
  })

  // create notification if not commenting on own post
  if (post.user.toString() !== user._id.toString()) {
    await Notification.create({
      from: user._id,
      to: post.user,
      type: "comment",
      post: postId,
      comment: comment._id,
    })
  }

  res.status(201).json({ comment })
})

export const deleteComment = expressAsyncHandler(async (req, res) => {
  const { userId } = getAuth(req)
  const { commentId } = req.params

  const user = await User.findOne({ clerkId: userId })
  const comment = await Comment.findById(commentId)

  if (!user || !comment) {
    res.status(404).json({ error: "User or comment not found" })
    return
  }

  if (comment.user.toString() !== user._id.toString()) {
    res.status(403).json({ error: "You can only delete your own comments" })
    return
  }

  // remove comment from post
  await Post.findByIdAndUpdate(comment.post, {
    $pull: { comments: commentId },
  })

  // delete the comment
  await Comment.findByIdAndDelete(commentId)

  res.status(200).json({ message: "Comment deleted successfully" })
})
