import expressAsyncHandler from "express-async-handler"
import User from "../models/user.modal"
import { clerkClient, getAuth } from "@clerk/express"
import Notification from "../models/notification.modal"
import { Types } from "mongoose"

export const getUserProfileByUsername = expressAsyncHandler(
  async (req, res) => {
    const { username } = req.params

    const user = await User.findOne({ username })

    if (!user) {
      res.status(404).json({ message: "User not found" })
      return
    }

    res.status(200).json(user)
  }
)
export const updateUserProfile = expressAsyncHandler(async (req, res) => {
  const { userId } = getAuth(req)

  const user = await User.findOneAndUpdate({ clerkId: userId }, req.body, {
    new: true,
  })

  if (!user) {
    res.status(404).json({ message: "User not found" })
    return
  }

  res.status(200).json(user)
})

export const syncAuthenticatedUserToDatabase = expressAsyncHandler(
  async (req, res) => {
    const { userId } = getAuth(req)

    if (!userId) {
      res.status(401).json({ message: "Unauthorized: User ID not provided." })
      return
    }

    const existingUser = await User.findOne({ clerkId: userId })

    if (existingUser) {
      res.status(200).json({
        user: existingUser,
        message: "User already exists in the database.",
      })
      return
    }

    const clerkUser = await clerkClient.users.getUser(userId)

    const email = clerkUser.emailAddresses?.[0]?.emailAddress
    const username = email?.split("@")[0] || "unknown"

    const newUserData = {
      clerkId: userId,
      email: email ?? "",
      firstName: clerkUser.firstName ?? "",
      lastName: clerkUser.lastName ?? "",
      username,
      profilePicture: clerkUser.imageUrl ?? "",
    }

    const createdUser = await User.create(newUserData)

    res.status(201).json({
      message: "New user successfully created.",
      data: createdUser,
    })
  }
)
export const getAuthenticatedUser = expressAsyncHandler(async (req, res) => {
  const { userId } = getAuth(req)
  const user = await User.findOne({ clerkId: userId })

  if (!user) {
    res.status(404).json({ error: "User not found" })
    return
  }

  res.status(200).json({ user })
})

export const followUserById = expressAsyncHandler(async (req, res) => {
  const { userId } = getAuth(req)
  const { targetUserId } = req.params

  if (!targetUserId || !Types.ObjectId.isValid(targetUserId)) {
    res.status(400).json({ error: "Invalid target user ID" })
    return
  }

  const targetObjectId = new Types.ObjectId(targetUserId)

  if (userId === targetUserId) {
    res.status(400).json({ error: "You cannot follow yourself" })
    return
  }

  const currentUser = await User.findOne({ clerkId: userId })
  const targetUser = await User.findById(targetObjectId)

  if (!currentUser || !targetUser) {
    res.status(404).json({ error: "User not found" })
    return
  }

  const isFollowing = currentUser.following.some(
    (id) => id.toString() === targetUserId
  )

  if (isFollowing) {
    // Unfollow
    await User.findByIdAndUpdate(currentUser._id, {
      $pull: { following: targetObjectId },

    })
    await User.findByIdAndUpdate(targetObjectId, {
      $pull: { followers: currentUser._id },
    })
  } else {
    // Follow
    await User.findByIdAndUpdate(currentUser._id, {
      $addToSet: { following: targetObjectId },
    })
    await User.findByIdAndUpdate(targetObjectId, {
      $addToSet: { followers: currentUser._id },
    })

    // Create notification
    await Notification.create({
      from: currentUser._id,
      to: targetObjectId,
      type: "follow",
    })
  }

  res.status(200).json({
    message: isFollowing
      ? "User unfollowed successfully"
      : "User followed successfully",
  })
})
