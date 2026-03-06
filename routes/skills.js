const express = require("express");
const router = express.Router();
const { Skill, TechBadge } = require("../models/Skill");
const { protect } = require("../middleware/authMiddleware");

// === SKILLS (progress bars) ===
router.get("/", async (req, res) => {
  try {
    const skills = await Skill.find().sort({ category: 1, order: 1 });
    res.json(skills);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.post("/", protect, async (req, res) => {
  try {
    const skill = await Skill.create(req.body);
    res.status(201).json(skill);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

router.put("/:id", protect, async (req, res) => {
  try {
    const skill = await Skill.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(skill);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

router.delete("/:id", protect, async (req, res) => {
  try {
    await Skill.findByIdAndDelete(req.params.id);
    res.json({ message: "Skill deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// === TECH BADGES ===
router.get("/badges", async (req, res) => {
  try {
    const badges = await TechBadge.find().sort({ order: 1 });
    res.json(badges);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.post("/badges", protect, async (req, res) => {
  try {
    const badge = await TechBadge.create(req.body);
    res.status(201).json(badge);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

router.put("/badges/:id", protect, async (req, res) => {
  try {
    const badge = await TechBadge.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(badge);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

router.delete("/badges/:id", protect, async (req, res) => {
  try {
    await TechBadge.findByIdAndDelete(req.params.id);
    res.json({ message: "Badge deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Bulk replace all badges
router.put("/badges", protect, async (req, res) => {
  try {
    await TechBadge.deleteMany({});
    const badges = await TechBadge.insertMany(req.body.badges || []);
    res.json(badges);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
