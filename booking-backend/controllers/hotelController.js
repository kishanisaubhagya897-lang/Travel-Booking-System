const db = require("../config/db");

exports.getHotels = (req, res) => {
  db.query("SELECT * FROM hotels", (err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results);
  });
};

exports.getHotelById = (req, res) => {
  const id = req.params.id;

  db.query(
    "SELECT * FROM hotels WHERE id = ?",
    [id],
    (err, results) => {
      if (err) return res.status(500).json(err);
      res.json(results[0]);
    }
  );
};