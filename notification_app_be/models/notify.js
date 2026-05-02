const mongoose = require("mongoose");
const notificationSchema = new mongoose.Schema({
  studentId: { type: String, required: true },
  type: { type: String, required: true },
  message: { type: String, required: true },
  isRead: {
    type: Boolean,
    default: false
  }
}, { timestamps: true });
notificationSchema.index({ studentId: 1, isRead: 1, createdAt: -1 });
module.exports = mongoose.model("Notification", notificationSchema);