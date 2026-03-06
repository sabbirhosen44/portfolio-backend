const mongoose = require("mongoose");

// Controls the "Get In Touch" / Contact section info
const contactInfoSchema = new mongoose.Schema({
  sectionTitle: { type: String, default: "Get In Touch" },
  sectionSubtitle: { type: String, default: "Have a project in mind or want to discuss opportunities? I'd love to hear from you!" },
  letsConnectTitle: { type: String, default: "Let's Connect" },
  letsConnectSubtitle: { type: String, default: "" },
  email: { type: String, default: "" },
  phone: { type: String, default: "" },
  location: { type: String, default: "" },
  availableFor: [{ type: String }],  // e.g. ["Freelance Projects", "Full-time Opportunities", "Consulting", "Technical Discussions"]
  sendMessageTitle: { type: String, default: "Send Message" },
  sendMessageSubtitle: { type: String, default: "Fill out the form below and I'll get back to you as soon as possible" },
}, { timestamps: true });

// Stores messages sent via the contact form
const messageSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  subject: { type: String, default: "" },
  message: { type: String, required: true },
  read: { type: Boolean, default: false },
}, { timestamps: true });

const ContactInfo = mongoose.model("ContactInfo", contactInfoSchema);
const Message = mongoose.model("Message", messageSchema);

module.exports = { ContactInfo, Message };
