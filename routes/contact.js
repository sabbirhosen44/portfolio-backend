const express = require("express");
const router = express.Router();
const { ContactInfo, Message } = require("../models/Contact");
const { protect } = require("../middleware/authMiddleware");

// === Contact Info (editable by admin) ===
router.get("/info", async (req, res) => {
  try {
    let info = await ContactInfo.findOne();
    if (!info) info = await ContactInfo.create({});
    res.json(info);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.put("/info", protect, async (req, res) => {
  try {
    let info = await ContactInfo.findOne();
    if (!info) info = new ContactInfo();
    Object.assign(info, req.body);
    await info.save();
    res.json(info);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// === Messages (sent by visitors via contact form) ===
router.get("/messages", protect, async (req, res) => {
  try {
    const messages = await Message.find().sort({ createdAt: -1 });
    res.json(messages);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.get("/messages/unread-count", protect, async (req, res) => {
  try {
    const count = await Message.countDocuments({ read: false });
    res.json({ count });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Public: visitors submit contact form
router.post("/messages", async (req, res) => {
  try {
    const { name, email, subject, message } = req.body;
    if (!name || !email || !message)
      return res.status(400).json({ message: "Name, email and message are required" });
    const msg = await Message.create({ name, email, subject, message });
    res.status(201).json({ message: "Message sent successfully", id: msg._id });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.patch("/messages/:id/read", protect, async (req, res) => {
  try {
    const msg = await Message.findByIdAndUpdate(req.params.id, { read: true }, { new: true });
    res.json(msg);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.delete("/messages/:id", protect, async (req, res) => {
  try {
    await Message.findByIdAndDelete(req.params.id);
    res.json({ message: "Message deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
