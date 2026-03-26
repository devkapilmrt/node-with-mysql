const express = require("express");
const cors = require("cors");

const app = express(); // ✅ FIRST create app

const userRoutes = require("./routes/user.routes");

app.use(cors());
app.use(express.json());

// ✅ THEN use routes
app.use("/api/users", userRoutes);

app.get("/", (req, res) => {
  res.send("API running 🚀");
});

module.exports = app;