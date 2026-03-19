const db = require("../config/db");

exports.createBooking = (req, res) => {
  const { user_id, type, item_id, date, guests } = req.body;

  const sql = "INSERT INTO bookings (user_id, type, item_id, date, guests) VALUES (?, ?, ?, ?, ?)";

  db.query(sql, [user_id, type, item_id, date, guests], (err, result) => {
    if (err) return res.status(500).json(err);

    res.json({ message: "Booking successful ✅" });
  });
};

exports.getUserBookings = (req, res) => {
  const userId = req.params.id;

  db.query(
    "SELECT * FROM bookings WHERE user_id = ?",
    [userId],
    (err, results) => {
      if (err) return res.status(500).json(err);
      res.json(results);
    }
  );
};

exports.deleteBooking = (req, res) => {
  const bookingId = req.params.id;

  db.query(
    "DELETE FROM bookings WHERE id = ?",
    [bookingId],
    (err, result) => {
      if (err) return res.status(500).json(err);

      res.json({ message: "Booking deleted successfully ✅" });
    }
  );
};