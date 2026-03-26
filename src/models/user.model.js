const db = require("../config/db");

exports.insertUser = (name, email, callback) => {
  const sql = "INSERT INTO users (name, email) VALUES (?, ?)";

  db.query(sql, [name, email], callback);
};

exports.getUsers = (callback) => {
  const sql = "SELECT * FROM users";

  db.query(sql, callback);
};
exports.deleteUser = (id, callback) => {
  const sql = "DELETE FROM users WHERE id = ?";

  db.query(sql, [id], callback);
};