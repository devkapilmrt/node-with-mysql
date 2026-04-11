const express = require("express");
const router = express.Router();
const { createUser, removeUser } = require("../controllers/user.controller");
const { fetchUsers } = require("../controllers/user.controller");
const upload = require("../config/multer");
const verifyToken = require("../middleware/authMiddleware");

router.post("/add", upload.array("profile"), createUser);

router.get("/", verifyToken, fetchUsers);
router.get("/:id", verifyToken, removeUser);

module.exports = router;
