import { useParams, useNavigate } from "react-router-dom";
import { useState } from "react";
import API from "../services/api";
import { jwtDecode } from "jwt-decode";

export default function Booking() {

  const { type, id } = useParams();
  const navigate = useNavigate();

  const [date, setDate] = useState("");
  const [guests, setGuests] = useState(1);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleBooking = async () => {

    // 🔐 Check login
    const token = localStorage.getItem("token");

    if (!token) {
      alert("Please login first 🔐");
      navigate("/login");
      return;
    }

    // 🧠 Get REAL user_id from token
    let user_id;

    try {
      const decoded = jwtDecode(token);
      user_id = decoded.id;
    } catch (error) {
      console.error("Invalid token");
      setMessage("Session expired. Please login again ❌");
      navigate("/login");
      return;
    }

    // ⚠️ Validation
    if (!date || guests < 1) {
      setMessage("Please select valid date and guests ⚠️");
      return;
    }

    try {
      setLoading(true);

      const res = await API.post("/bookings", {
        user_id,   // ✅ REAL USER ID
        type,
        item_id: id,
        date,
        guests
      });

      setMessage(res.data.message || "Booking successful ✅");

      // Reset form
      setDate("");
      setGuests(1);

    } catch (err) {
      console.error(err);
      setMessage("Booking failed ❌");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-gradient-to-br from-primary via-slate-800 to-black p-6">

      <div className="bg-white/90 backdrop-blur-lg p-8 rounded-2xl shadow-2xl w-full max-w-md">

        <h1 className="text-2xl font-bold mb-6 text-center text-primary">
          Booking {type} #{id}
        </h1>

        {/* Date */}
        <input 
          type="date"
          className="w-full p-3 border rounded-lg mb-4 focus:ring-2 focus:ring-accent outline-none"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />

        {/* Guests */}
        <input 
          type="number"
          placeholder="Guests"
          className="w-full p-3 border rounded-lg mb-4 focus:ring-2 focus:ring-accent outline-none"
          value={guests}
          min="1"
          onChange={(e) => setGuests(e.target.value)}
        />

        {/* Button */}
        <button 
          onClick={handleBooking}
          disabled={loading}
          className="w-full bg-gradient-to-r from-accent to-cyan-400 py-3 rounded-lg font-bold text-black hover:opacity-90 transition"
        >
          {loading ? "Processing..." : "Confirm Booking"}
        </button>

        {/* Message */}
        {message && (
          <p className={`mt-4 text-center font-semibold ${
            message.includes("failed") || message.includes("expired")
              ? "text-red-600"
              : "text-green-600"
          }`}>
            {message}
          </p>
        )}

      </div>
    </div>
  );
}