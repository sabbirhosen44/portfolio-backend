const mongoose = require("mongoose");

// Controls the "About Me" section
const aboutSchema = new mongoose.Schema({
  sectionTitle: { type: String, default: "About Me" },
  sectionSubtitle: { type: String, default: "Passionate about creating digital experiences that make a difference" },
  bio: { type: String, default: "" }, // The long multi-paragraph bio text
  traits: [
    {
      icon: { type: String },        // icon name e.g. "code", "lightbulb", "refresh"
      title: { type: String },       // e.g. "Clean Code"
      description: { type: String }, // e.g. "Writing maintainable and scalable solutions"
      order: { type: Number },
    }
  ],
}, { timestamps: true });

module.exports = mongoose.model("About", aboutSchema);
