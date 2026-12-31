const cloudinary = require("cloudinary").v2;
const multer = require("multer");
const { CloudinaryStorage } = require("multer-storage-cloudinary");

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

/* ===============================
   IMAGE STORAGE (profile etc.)
================================ */
const imageStorage = new CloudinaryStorage({
  cloudinary,
  params: {
    folder: "portfolio",
    allowed_formats: ["jpg", "jpeg", "png", "gif", "webp", "svg"],
    transformation: [{ quality: "auto", fetch_format: "auto" }],
  },
});

/* ===============================
   RESUME STORAGE (PDF / DOC / DOCX)
   Custom Multer Engine
================================ */
const fileStorage = {
  _handleFile(req, file, cb) {
    const safeName = file.originalname.replace(/\s+/g, "_");
    const ext = safeName.split(".").pop().toLowerCase();
    const rawBase = safeName.split(".").slice(0, -1).join(".") || "resume";
    const base = rawBase.replace(/[^a-zA-Z0-9_-]/g, "_");

    const publicId = `portfolio/resumes/${Date.now()}-${base}`;

    const stream = cloudinary.uploader.upload_stream(
      {
        resource_type: "raw",
        public_id: publicId,
        format: ext,
        access_mode: "public",
      },
      (error, result) => {
        if (error) return cb(error);

        cb(null, {
          path: result.secure_url,
          filename: result.public_id,
          size: result.bytes,
          originalname: file.originalname,
        });
      },
    );

    file.stream.pipe(stream);
  },

  _removeFile(req, file, cb) {
    cloudinary.uploader.destroy(file.filename, { resource_type: "raw" }, cb);
  },
};

const uploadImage = multer({ storage: imageStorage });
const uploadFile = multer({ storage: fileStorage });

module.exports = {
  cloudinary,
  uploadImage,
  uploadFile,
};
