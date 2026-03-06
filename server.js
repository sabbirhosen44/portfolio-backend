require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

const app = express();

// Connect DB
connectDB();

// Middleware
app.use(cors({ origin: "*" }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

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

app.get("/", (req, res) => res.json({ message: "Portfolio Admin API running ✅" }));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
