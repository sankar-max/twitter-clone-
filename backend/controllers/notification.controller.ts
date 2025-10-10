import { getAuth } from "@clerk/express"
import expressAsyncHandler from "express-async-handler"
import Notification from "../models/notification.modal"
import User from "../models/user.modal"

export const getNotifications = expressAsyncHandler(async (req, res) => {
  const { userId } = getAuth(req)

  const user = await User.findOne({ clerkId: userId })
  if (!user) {
    res.status(404).json({ error: "User not found" })
    return
  }

  const notifications = await Notification.find({ to: user._id })
    .sort({ createdAt: -1 })
    .populate("from", "username firstName lastName profilePicture")
    .populate("post", "content image")
    .populate("comment", "content")

  res.status(200).json({ notifications })
})

export const deleteNotification = expressAsyncHandler(async (req, res) => {
  const { userId } = getAuth(req)
  const { notificationId } = req.params

  const user = await User.findOne({ clerkId: userId })
  if (!user) {
    res.status(404).json({ error: "User not found" })
    return
  }

  const notification = await Notification.findOneAndDelete({
    _id: notificationId,
    to: user._id,
  })

  if (!notification) {
    res.status(404).json({ error: "Notification not found" })
    return
  }

  res.status(200).json({ message: "Notification deleted successfully" })
})
