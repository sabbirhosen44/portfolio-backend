const mongoose = require("mongoose");

// Controls "Education & Achievements" section with 3 tabs: Education, Achievements, Leadership

const educationSchema = new mongoose.Schema({
  type: {
    type: String,
    required: true,
    enum: ["education", "achievement", "leadership"],
  },
  // Education fields
  degree: { type: String, default: "" },         // e.g. "B.Sc. in Computer Science and Engineering"
  institution: { type: String, default: "" },
  startDate: { type: String, default: "" },       // e.g. "January 2020"
  endDate: { type: String, default: "" },         // e.g. "December 2025"
  current: { type: Boolean, default: false },
  description: { type: String, default: "" },     // main description paragraph
  highlights: [{ type: String }],                 // bullet point highlights (Key Highlights)

  // Achievement fields
  title: { type: String, default: "" },
  subtitle: { type: String, default: "" },
  date: { type: String, default: "" },
  details: { type: String, default: "" },

  // Leadership fields  
  role: { type: String, default: "" },
  organization: { type: String, default: "" },
  period: { type: String, default: "" },
  impact: { type: String, default: "" },

  order: { type: Number, default: 0 },
}, { timestamps: true });

module.exports = mongoose.model("Education", educationSchema);
