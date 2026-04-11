const express = require("express");
const cors = require("cors");
const path = require("path");
const authRoutes = require("./routes/authRoutes");

const app = express(); // ✅ FIRST create app

const userRoutes = require("./routes/user.routes");

app.use(cors());
app.use(express.json());

// ✅ THEN use routes
app.use("/api/users", userRoutes);
app.use("/api/auth", authRoutes);
app.use("/kapil-files", express.static(path.join(__dirname, "../uploads")));
app.get("/", (req, res) => {
  res.send("API running 🚀");
});

module.exports = app;
