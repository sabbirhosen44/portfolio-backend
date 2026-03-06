const mongoose = require("mongoose");

// Controls both "Featured Projects" and "Other Projects" sections
const projectSchema = new mongoose.Schema({
  title: { type: String, required: true },
  tag: { type: String, default: "" },           // e.g. "Featured", "Released"
  description: { type: String, required: true },
  image: { type: String, default: "" },
  imagePublicId: { type: String, default: "" },
  techStack: [{ type: String }],                // array of tech names
  githubUrl: { type: String, default: "" },
  liveUrl: { type: String, default: "" },
  isFeatured: { type: Boolean, default: false }, // true = large card, false = small card
  order: { type: Number, default: 0 },
}, { timestamps: true });

module.exports = mongoose.model("Project", projectSchema);
