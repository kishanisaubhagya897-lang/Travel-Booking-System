const db = require("../config/db");

exports.getVehicles = (req, res) => {
  db.query("SELECT * FROM vehicles", (err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results);
  });
};

exports.getVehicleById = (req, res) => {
  const id = req.params.id;

  db.query(
    "SELECT * FROM vehicles WHERE id = ?",
    [id],
    (err, results) => {
      if (err) return res.status(500).json(err);
      res.json(results[0]);
    }
  );
};