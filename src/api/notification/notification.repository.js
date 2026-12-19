import { NotificationModel } from "./notification.model.js";

export const notificationRepository = {
  getByUserId: (userId) => {
    return NotificationModel.find({ user: userId })
      .sort({ createdAt: -1 })
      .exec();
  },

  create: ({ userId, message }) => {
    return NotificationModel.create({
      user: userId,
      message,
    });
  },

  updateReadStatus: ({ notificationId, userId, read }) => {
    return NotificationModel.findOneAndUpdate(
      { _id: notificationId, user: userId },
      { $set: { read } },
      { returnDocument: "after", runValidators: true },
    ).exec();
  },

  deleteNotificationsByUserId: (userId) => {
    return NotificationModel.deleteMany({ user: userId }).exec();
  },
};
