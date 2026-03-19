import { useEffect, useState } from "react";
import API from "../services/api";
import { jwtDecode } from "jwt-decode";

export default function Dashboard() {

  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  // 🔄 Fetch bookings
  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const token = localStorage.getItem("token");
        const decoded = jwtDecode(token);

        const res = await API.get(`/bookings/user/${decoded.id}`);
        setBookings(res.data);

      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchBookings();
  }, []);

  // ❌ Delete booking
  const handleDelete = async (id) => {

    const confirmDelete = window.confirm("Are you sure you want to cancel this booking?");
    if (!confirmDelete) return;

    try {
      await API.delete(`/bookings/${id}`);

      // remove from UI instantly
      setBookings((prev) => prev.filter((b) => b.id !== id));

    } catch (err) {
      console.error(err);
      alert("Failed to delete booking ❌");
    }
  };

  return (
    <div className="min-h-screen bg-soft p-10">

      <h1 className="text-3xl font-bold mb-8 text-center">
        My Bookings
      </h1>

      <div className="max-w-4xl mx-auto space-y-4">

        {/* Loading */}
        {loading ? (
          <p className="text-center text-gray-500">Loading...</p>
        ) : bookings.length === 0 ? (
          <p className="text-center text-gray-500">
            No bookings yet 😢
          </p>
        ) : (
          bookings.map((booking) => (
            <div 
              key={booking.id}
              className="bg-white p-5 rounded-xl shadow flex justify-between items-center hover:shadow-lg transition"
            >
              <div>
                <p><strong>Type:</strong> {booking.type}</p>
                <p><strong>Item ID:</strong> {booking.item_id}</p>
                <p><strong>Date:</strong> {booking.date}</p>
                <p><strong>Guests:</strong> {booking.guests}</p>
              </div>

              <div className="flex flex-col gap-2 items-end">
                <span className="bg-accent px-3 py-1 rounded text-black font-semibold">
                  Active
                </span>

                <button
                  onClick={() => handleDelete(booking.id)}
                  className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 transition"
                >
                  Cancel
                </button>
              </div>
            </div>
          ))
        )}

      </div>

    </div>
  );
}