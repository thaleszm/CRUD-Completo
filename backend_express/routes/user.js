const express = require("express");
const router = express.Router();

const db = require("../config/db.js");

// GET USERS
router.get("/", (req, res) => {
  const sql = "SELECT * FROM users";

  db.query(sql, (err, result) => {
    if (err) {
      return res.status(500).json(err);
    }

    res.json(result);
  });
});

// CREATE USER
router.post("/", (req, res) => {
  const { name, email } = req.body;

  const sql =
    "INSERT INTO users (name, email) VALUES (?, ?)";

  db.query(sql, [name, email], (err, result) => {
    if (err) {
      return res.status(500).json(err);
    }

    res.json({
      message: "Usuário criado"
    });
  });
});

// UPDATE USER
router.put("/:id", (req, res) => {
  const { id } = req.params;
  const { name, email } = req.body;

  const sql =
    "UPDATE users SET name=?, email=? WHERE id=?";

  db.query(sql, [name, email, id], (err) => {
    if (err) {
      return res.status(500).json(err);
    }

    res.json({
      message: "Usuário atualizado"
    });
  });
});

// DELETE USER
router.delete("/:id", (req, res) => {
  const { id } = req.params;

  const sql = "DELETE FROM users WHERE id=?";

  db.query(sql, [id], (err) => {
    if (err) {
      return res.status(500).json(err);
    }

    res.json({
      message: "Usuário removido"
    });
  });
});

module.exports = router;