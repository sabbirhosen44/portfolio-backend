const express = require("express");
const router = express.Router();
const Footer = require("../models/Footer");
const { protect } = require("../middleware/authMiddleware");

router.get("/", async (req, res) => {
  try {
    let footer = await Footer.findOne();
    if (!footer) footer = await Footer.create({});
    res.json(footer);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.put("/", protect, async (req, res) => {
  try {
    let footer = await Footer.findOne();
    if (!footer) footer = new Footer();
    Object.assign(footer, req.body);
    await footer.save();
    res.json(footer);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
