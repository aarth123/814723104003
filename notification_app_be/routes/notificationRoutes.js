const express = require("express");
const router = express.Router();
const Notification = require("../models/notification");
const Log = require("../../logging_middleware/logs");
router.post("/", async (req, res) => {
  try {
    const data = await Notification.create(req.body);
    await Log("backend", "info", "notif", "created");
    res.status(201).json(data);
  } 
  catch (err) {
    await Log("backend", "error", "notif", err.message);
    res.status(500).json({ error: "create failed" });
  }
});
router.get("/", async (req, res) => {
  try {
    let page = parseInt(req.query.page) || 1;
    let limit = parseInt(req.query.limit) || 10;
    let type = req.query.type;
    let studentId = req.query.studentId;
    const filter = {};
    if (type) filter.type = type;
    if (studentId) filter.studentId = studentId;
    const result = await Notification.find(filter)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit);
    await Log("backend", "info", "notif", "fetched notifications");
    res.json(result);
  } 
  catch (err) {
    await Log("backend", "error", "notif", err.message);
    res.status(500).json({ error: "fetch error" });
  }
});
router.put("/:id/read", async (req, res) => {
  try {
    const item = await Notification.findByIdAndUpdate(
      req.params.id,
      { isRead: true },
      { new: true }
    );
    if (!item) {
      return res.status(404).json({ msg: "not found" });
    }
    await Log("backend", "info", "notif", "read updated");
    res.json(item);
  }
   catch (err) {
    await Log("backend", "error", "notif", err.message);
    res.status(500).json({ error: "update error" });
  }
});
module.exports = router;