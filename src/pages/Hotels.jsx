import { useEffect, useState } from "react";
import Card from "../components/Card";
import API from "../services/api";

export default function Hotels() {

  const [hotels, setHotels] = useState([]);
  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("");

  useEffect(() => {
    API.get("/hotels") // ✅ correct endpoint
      .then((res) => setHotels(res.data))
      .catch((err) => console.error(err));
  }, []);

  // 🔍 Filter logic
  const filteredHotels = hotels.filter((h) => {
    return (
      h.title.toLowerCase().includes(search.toLowerCase()) &&
      h.location.toLowerCase().includes(location.toLowerCase())
    );
  });

  return (
    <div className="p-10 bg-soft min-h-screen">

      <h1 className="text-3xl font-bold mb-8 text-center">
        Available Hotels
      </h1>

      {/* 🔍 Search + Filter */}
      <div className="flex flex-col md:flex-row gap-4 mb-8 max-w-4xl mx-auto">

        <input
          type="text"
          placeholder="Search hotels..."
          className="p-3 border rounded-lg w-full focus:ring-2 focus:ring-accent outline-none"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <input
          type="text"
          placeholder="Filter by location..."
          className="p-3 border rounded-lg w-full focus:ring-2 focus:ring-accent outline-none"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
        />

      </div>

      {/* 🏨 Hotel Cards */}
      <div className="grid md:grid-cols-3 gap-8">

        {filteredHotels.length === 0 ? (
          <p className="text-center col-span-3 text-gray-500">
            No hotels found 😢
          </p>
        ) : (
          filteredHotels.map((hotel) => (
            <Card 
              key={hotel.id}
              id={hotel.id}
              type="hotels"   // ✅ VERY IMPORTANT
              image={hotel.image}
              title={hotel.title}
              location={hotel.location}
              price={`$${hotel.price} / night`}
              rating={hotel.rating}
              buttonText="Book Now"
            />
          ))
        )}

      </div>

    </div>
  );
}