require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

const app = express();

// Middleware
app.use(cors({ origin: "*" }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Health check
app.get("/", (req, res) => res.json({ message: "Portfolio Admin API running ✅" }));

// Ensure DB connection before handling API routes (serverless-safe)
app.use("/api", async (req, res, next) => {
  try {
    await connectDB();
    next();
  } catch (error) {
    console.error("Database connection error:", error.message);
    res.status(500).json({ message: "Database connection failed" });
  }
});

// Routes
app.use("/api/auth", require("./routes/auth"));
app.use("/api/hero", require("./routes/hero"));
app.use("/api/about", require("./routes/about"));
app.use("/api/skills", require("./routes/skills"));
app.use("/api/projects", require("./routes/projects"));
app.use("/api/education", require("./routes/education"));
app.use("/api/contact", require("./routes/contact"));
app.use("/api/footer", require("./routes/footer"));
app.use("/api/stats", require("./routes/stats"));

// Global error handler (surfaces Multer/Cloudinary errors as JSON)
app.use((err, req, res, next) => {
  console.error("Unhandled error:", err);
  res.status(err.status || 500).json({
    message: err.message || "Internal Server Error",
  });
});

if (require.main === module) {
  const PORT = process.env.PORT || 5000;
  connectDB()
    .then(() => {
      app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
    })
    .catch(() => {
      process.exit(1);
    });
}

module.exports = app;
