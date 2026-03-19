const express = require("express");
const router = express.Router();
const { createBooking, getUserBookings, deleteBooking} = require("../controllers/bookingController");

router.get("/user/:id", getUserBookings);
router.post("/", createBooking);
router.delete("/:id", deleteBooking);

module.exports = router;

