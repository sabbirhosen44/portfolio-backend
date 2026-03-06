const mongoose = require("mongoose");

// Controls: Navbar name, Hero section - name, title, tagline, stats, photo, resume, buttons
const heroSchema = new mongoose.Schema({
  name: { type: String, default: "Md. Sabbir Hosen" },
  navName: { type: String, default: "Md. Sabbir Hosen" },
  title: { type: String, default: "Full Stack Developer" },
  tagline: { type: String, default: "Passionate about building scalable web applications with MERN stack, NestJS, and modern technologies." },
  profileImage: { type: String, default: "" },
  profileImagePublicId: { type: String, default: "" },
  resumeUrl: { type: String, default: "" },
  resumePublicId: { type: String, default: "" },
  viewMyWorkLabel: { type: String, default: "View My Work" },
  downloadResumeLabel: { type: String, default: "Download Resume" },
  stats: [
    {
      value: { type: String },  // e.g. "500+"
      label: { type: String },  // e.g. "Problems Solved"
    }
  ],
  // Navbar links
  navLinks: [
    {
      label: { type: String },
      href: { type: String },
      order: { type: Number },
    }
  ],
  // Social icons shown in navbar/hero
  socialLinks: [
    {
      platform: { type: String },   // github, linkedin, twitter, etc.
      url: { type: String },
      icon: { type: String },       // icon class or svg name
      order: { type: Number },
    }
  ],
  availableForOpportunities: { type: Boolean, default: true },
}, { timestamps: true });

module.exports = mongoose.model("Hero", heroSchema);
