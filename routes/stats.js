const express = require("express");
const router = express.Router();
const { protect } = require("../middleware/authMiddleware");
const Project = require("../models/Project");
const { Skill, TechBadge } = require("../models/Skill");
const { Message } = require("../models/Contact");
const Education = require("../models/Education");

router.get("/", protect, async (req, res) => {
  try {
    const [totalProjects, featuredProjects, totalSkills, totalBadges, totalMessages, unreadMessages, totalEducation, totalAchievements, totalLeadership] = await Promise.all([
      Project.countDocuments(),
      Project.countDocuments({ isFeatured: true }),
      Skill.countDocuments(),
      TechBadge.countDocuments(),
      Message.countDocuments(),
      Message.countDocuments({ read: false }),
      Education.countDocuments({ type: "education" }),
      Education.countDocuments({ type: "achievement" }),
      Education.countDocuments({ type: "leadership" }),
    ]);
    res.json({
      totalProjects, featuredProjects, totalSkills, totalBadges,
      totalMessages, unreadMessages, totalEducation, totalAchievements, totalLeadership
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
