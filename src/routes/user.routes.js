const express = require("express");
const router = express.Router();
const { createUser, removeUser } = require("../controllers/user.controller");
const { fetchUsers } = require("../controllers/user.controller");

router.post("/add", createUser);

router.get("/", fetchUsers);
router.get("/:id", removeUser);

module.exports = router;