const express = require("express");
const router = express.Router();
const Project = require("../models/Project");
const { protect } = require("../middleware/authMiddleware");
const { uploadImage, cloudinary } = require("../config/cloudinary");

router.get("/", async (req, res) => {
  try {
    const projects = await Project.find().sort({ isFeatured: -1, order: 1 });
    res.json(projects);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.post("/", protect, uploadImage.single("image"), async (req, res) => {
  try {
    const data = { ...req.body };
    if (typeof data.techStack === "string") data.techStack = JSON.parse(data.techStack);
    if (req.file) {
      data.image = req.file.path;
      data.imagePublicId = req.file.filename;
    }
    const project = await Project.create(data);
    res.status(201).json(project);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

router.put("/:id", protect, uploadImage.single("image"), async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);
    if (!project) return res.status(404).json({ message: "Project not found" });
    const data = { ...req.body };
    if (typeof data.techStack === "string") data.techStack = JSON.parse(data.techStack);
    if (req.file) {
      if (project.imagePublicId) await cloudinary.uploader.destroy(project.imagePublicId);
      data.image = req.file.path;
      data.imagePublicId = req.file.filename;
    }
    const updated = await Project.findByIdAndUpdate(req.params.id, data, { new: true });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

router.delete("/:id", protect, async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);
    if (!project) return res.status(404).json({ message: "Project not found" });
    if (project.imagePublicId) await cloudinary.uploader.destroy(project.imagePublicId);
    await project.deleteOne();
    res.json({ message: "Project deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
