const express = require("express");
const router = express.Router();
const { createUser } = require("../controllers/user.controller");
const { fetchUsers } = require("../controllers/user.controller");

router.post("/add", createUser);

router.get("/", fetchUsers);

module.exports = router;