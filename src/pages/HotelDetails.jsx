import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import API from "../services/api";

export default function HotelDetails() {

  const { id } = useParams();
  const navigate = useNavigate();

  const [hotel, setHotel] = useState(null);

  useEffect(() => {
    API.get(`/hotels/${id}`)
      .then((res) => setHotel(res.data))
      .catch((err) => console.error(err));
  }, [id]);

  if (!hotel) {
    return <p className="text-center mt-10">Loading...</p>;
  }

  return (
    <div className="p-10 bg-soft min-h-screen">

      <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-lg p-6">

        <img 
          src={hotel.image || "https://via.placeholder.com/800x400?text=No+Image"}
          alt={hotel.title}
          className="w-full h-64 object-cover rounded-xl mb-6"
          onError={(e) => {
            e.target.src = "https://via.placeholder.com/800x400?text=Image+Error";
          }}
        />

        <h1 className="text-3xl font-bold mb-2">
          {hotel.title}
        </h1>

        <p className="text-gray-500 mb-4">
          {hotel.location}
        </p>

        <p className="mb-4">
          {hotel.description || "Comfortable hotel with great facilities."}
        </p>

        <h2 className="text-xl font-bold text-accent mb-4">
          ${hotel.price} / night
        </h2>

        <button 
          onClick={() => navigate(`/booking/hotels/${id}`)}
          className="bg-primary text-white px-6 py-2 rounded hover:bg-opacity-90"
        >
          Book Now
        </button>

      </div>
    </div>
  );
}