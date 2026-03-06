const mongoose = require("mongoose");

// Controls the Footer section
const footerSchema = new mongoose.Schema({
  name: { type: String, default: "Md. Sabbir Hosen" },
  bio: { type: String, default: "Full Stack Developer passionate about creating digital experiences..." },
  quickLinks: [
    {
      label: { type: String },
      href: { type: String },
      order: { type: Number },
    }
  ],
  connectLinks: [
    {
      platform: { type: String },
      url: { type: String },
      icon: { type: String },
      order: { type: Number },
    }
  ],
  copyright: { type: String, default: "© 2024 Md. Sabbir Hosen. All rights reserved." },
}, { timestamps: true });

module.exports = mongoose.model("Footer", footerSchema);
