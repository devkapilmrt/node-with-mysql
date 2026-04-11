const db = require("../config/db");
const { insertUser } = require("../models/user.model");
const { getUsers } = require("../models/user.model");
const { deleteUser } = require("../models/user.model");
const fs = require("fs");
const bcrypt = require("bcrypt");

exports.createUser = async (req, res) => {
  const { name, email, password } = req.body;
  const files = req.files;

  const filePath =
    req.files?.map((file) => file.path.replace(/\\/g, "/")) || [];

  if (!name || !email || !password) {
    return res.status(400).json({ message: "All fields required" });
  }

  const q = "SELECT * FROM users WHERE email = ?";

  db.query(q, [email], async (error, result) => {
    if (error) return res.status(500).json({ error });

    if (result.length > 0) {
      if (files && files.length > 0) {
        files.forEach((file) => {
          fs.unlink(file.path, () => {});
        });
      }

      return res
        .status(409)
        .json({ success: false, message: "User already exists." });
    }

    try {
      // 🔐 HASH PASSWORD
      const hashedPassword = await bcrypt.hash(password, 10);

      insertUser(
        name,
        email,
        JSON.stringify(filePath),
        hashedPassword, // ✅ store hashed password
        (err, result) => {
          if (err) {
            return res.status(500).json({ error: err });
          }

          res.json({
            message: "User added successfully ✅",
            data: result,
          });
        },
      );
    } catch (err) {
      return res.status(500).json({ message: "Hashing error" });
    }
  });
};

exports.fetchUsers = (req, res) => {
  getUsers((err, results) => {
    if (err) {
      return res.status(500).json({
        success: false,
        error: err,
      });
    }

    res.json({
      succes: true,
      resultSize: results.length,
      message: "Users fetched successfully ✅",
      data: results,
    });
  });
};

exports.removeUser = (req, res) => {
  const { id } = req.params;

  deleteUser(id, (err, result) => {
    if (err) {
      return res.status(500).json({ error: err });
    }

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json({ message: "User deleted successfully ✅" });
  });
};
