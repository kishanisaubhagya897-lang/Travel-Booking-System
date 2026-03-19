const db = require("../config/db");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

exports.register = async (req, res) => {
  const { name, email, password } = req.body;

  try {
    const hashed = await bcrypt.hash(password, 10);

    db.query(
      "INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)",
      [name, email, hashed, "user"],
      (err, result) => {
        if (err) {
          console.log(err);
          return res.status(500).json({ message: "Registration failed ❌" });
        }

        return res.json({ message: "User registered ✅" });
      }
    );

  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Server error ❌" });
  }
};

exports.login = (req, res) => {
  const { email, password } = req.body;

  db.query("SELECT * FROM users WHERE email = ?", [email], async (err, results) => {
    if (err) return res.status(500).json(err);

    if (results.length === 0) {
      return res.status(400).json({ message: "User not found" });
    }

    const user = results[0];

    const match = await bcrypt.compare(password, user.password);

    if (!match) {
      return res.status(400).json({ message: "Invalid password" });
    }

    const token = jwt.sign(
          { id: user.id, email: user.email },"secretkey",{ expiresIn: "1d" } );

    res.json({ token });
  });
};