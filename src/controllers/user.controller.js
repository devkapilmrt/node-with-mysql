const db = require("../config/db");
const { insertUser } = require("../models/user.model");
const { getUsers } = require("../models/user.model");
const { deleteUser } = require("../models/user.model");

exports.createUser = (req, res) => {
  const { name, email } = req.body;

  if (!name || !email) {
    return res.status(400).json({ message: "All fields required" });
  }
  console.log("name:", name, "email:", email);

  const q = "SELECT * FROM users WHERE email = ?";
  db.query(q, [email], (error, result) => {
    if (error) return res.status(500).json({ error: err });

    if (result.length > 0)
      return res
        .status(409)
        .json({ success: false, message: "User already exists." });
    insertUser(name, email, (err, result) => {
      if (err) {
        return res.status(500).json({ error: err });
      }

      res.json({
        message: "User added successfully ✅",
        data: result,
      });
    });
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
