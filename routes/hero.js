const express = require("express");
const router = express.Router();
const Hero = require("../models/Hero");
const { protect } = require("../middleware/authMiddleware");
const { uploadImage, uploadFile, cloudinary } = require("../config/cloudinary");

/* ===============================
   GET /api/hero  (Public)
================================ */
router.get("/", async (req, res) => {
  try {
    let hero = await Hero.findOne();
    if (!hero) hero = await Hero.create({});
    res.json(hero);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

/* ===============================
   PUT /api/hero  (Protected)
================================ */
router.put("/", protect, async (req, res) => {
  try {
    let hero = await Hero.findOne();
    if (!hero) hero = new Hero();

    const fields = [
      "name",
      "navName",
      "title",
      "tagline",
      "viewMyWorkLabel",
      "downloadResumeLabel",
      "stats",
      "navLinks",
      "socialLinks",
      "availableForOpportunities",
    ];

    fields.forEach((f) => {
      if (req.body[f] !== undefined) hero[f] = req.body[f];
    });

    await hero.save();
    res.json(hero);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

/* ===============================
   POST /api/hero/upload-profile
================================ */
router.post(
  "/upload-profile",
  protect,
  uploadImage.single("image"),
  async (req, res) => {
    try {
      if (!req.file)
        return res.status(400).json({ message: "No image file provided" });

      let hero = await Hero.findOne();
      if (!hero) hero = new Hero();

      if (hero.profileImagePublicId) {
        await cloudinary.uploader.destroy(hero.profileImagePublicId);
      }

      hero.profileImage = req.file.path;
      hero.profileImagePublicId = req.file.filename;

      await hero.save();

      res.json({
        url: req.file.path,
        publicId: req.file.filename,
      });
    } catch (err) {
      res.status(500).json({ message: err.message });
    }
  },
);

/* ===============================
   POST /api/hero/upload-resume
================================ */
router.post(
  "/upload-resume",
  protect,
  uploadFile.single("resume"),
  async (req, res) => {
    try {
      if (!req.file)
        return res.status(400).json({ message: "No resume file provided" });

      let hero = await Hero.findOne();
      if (!hero) hero = new Hero();

      // Delete previous resume (ignore if already missing in Cloudinary)
      if (hero.resumePublicId) {
        try {
          await cloudinary.uploader.destroy(hero.resumePublicId, {
            resource_type: "raw",
          });
        } catch (destroyErr) {
          console.warn("Previous resume delete warning:", destroyErr.message);
        }
      }

      const originalName = req.file.originalname
        .split(".")
        .slice(0, -1)
        .join("_");

      // Generate clean download URL with real filename
      const downloadUrl = cloudinary.url(req.file.filename, {
        resource_type: "raw",
        flags: `attachment:${originalName}`,
      });

      hero.resumeUrl = downloadUrl;
      hero.resumePublicId = req.file.filename;

      await hero.save();

      res.json({
        url: downloadUrl,
        publicId: req.file.filename,
      });
    } catch (err) {
      res.status(500).json({ message: err.message });
    }
  },
);

module.exports = router;
