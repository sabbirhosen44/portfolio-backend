const mongoose = require("mongoose");

// Controls "Skills & Technologies" section
// Proficiency skills (with % bar) + Technology badges

const skillSchema = new mongoose.Schema({
  name: { type: String, required: true },
  category: {
    type: String,
    required: true,
    enum: ["Frontend", "Backend", "Database & Tools"],
  },
  percentage: { type: Number, min: 0, max: 100, default: 80 }, // for progress bars
  order: { type: Number, default: 0 },
}, { timestamps: true });

// Technology badges (the tag cloud)
const techBadgeSchema = new mongoose.Schema({
  name: { type: String, required: true },
  order: { type: Number, default: 0 },
}, { timestamps: true });

const Skill = mongoose.model("Skill", skillSchema);
const TechBadge = mongoose.model("TechBadge", techBadgeSchema);

module.exports = { Skill, TechBadge };
