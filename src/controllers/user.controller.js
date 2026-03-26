const { insertUser } = require("../models/user.model");
const { getUsers } = require("../models/user.model");
const { deleteUser } = require("../models/user.model");

exports.createUser = (req, res) => {
  const { name, email } = req.body;

  if (!name || !email) {
    return res.status(400).json({ message: "All fields required" });
  }

  insertUser(name, email, (err, result) => {
    if (err) {
      return res.status(500).json({ error: err });
    }

    res.json({
      message: "User added successfully ✅",
      data: result,
    });
  });
};



exports.fetchUsers = (req, res) => {
  getUsers((err, results) => {
    if (err) {
      return res.status(500).json({ 
        success:false,
        error: err 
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
