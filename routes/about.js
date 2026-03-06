const express = require("express");
const router = express.Router();
const About = require("../models/About");
const { protect } = require("../middleware/authMiddleware");

router.get("/", async (req, res) => {
  try {
    let about = await About.findOne();
    if (!about) about = await About.create({});
    res.json(about);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.put("/", protect, async (req, res) => {
  try {
    let about = await About.findOne();
    if (!about) about = new About();
    const { sectionTitle, sectionSubtitle, bio, traits } = req.body;
    if (sectionTitle !== undefined) about.sectionTitle = sectionTitle;
    if (sectionSubtitle !== undefined) about.sectionSubtitle = sectionSubtitle;
    if (bio !== undefined) about.bio = bio;
    if (traits !== undefined) about.traits = traits;
    await about.save();
    res.json(about);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
