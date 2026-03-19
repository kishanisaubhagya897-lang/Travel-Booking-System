const db = require("../config/db");

exports.getAgents = (req, res) => {
  db.query("SELECT * FROM agents", (err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results);
  });
};

exports.getAgentById = (req, res) => {
  const id = req.params.id;

  db.query(
    "SELECT * FROM agents WHERE id = ?",
    [id],
    (err, results) => {
      if (err) return res.status(500).json(err);
      res.json(results[0]);
    }
  );
};