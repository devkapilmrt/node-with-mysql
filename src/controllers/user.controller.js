const { insertUser } = require("../models/user.model");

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

const { getUsers } = require("../models/user.model");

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
