import { useEffect, useState } from "react";
import Card from "../components/Card";
import API from "../services/api";

export default function Vehicles() {

  const [vehicles, setVehicles] = useState([]);
  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("");

  useEffect(() => {
    API.get("/vehicles")
      .then((res) => setVehicles(res.data))
      .catch((err) => console.error(err));
  }, []);

  // 🔍 Filter logic
  const filteredVehicles = vehicles.filter((v) => {
    return (
      v.title.toLowerCase().includes(search.toLowerCase()) &&
      v.location.toLowerCase().includes(location.toLowerCase())
    );
  });

  return (
    <div className="p-10 bg-soft min-h-screen">

      <h1 className="text-3xl font-bold mb-8 text-center">
        Available Vehicles
      </h1>

      {/* 🔍 Search + Filter */}
      <div className="flex flex-col md:flex-row gap-4 mb-8 max-w-4xl mx-auto">

        <input
          type="text"
          placeholder="Search vehicles..."
          className="p-3 border rounded-lg w-full"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <input
          type="text"
          placeholder="Filter by location..."
          className="p-3 border rounded-lg w-full"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
        />

      </div>

      {/* 🚗 Vehicle Cards */}
      <div className="grid md:grid-cols-3 gap-8">
        {filteredVehicles.length === 0 ? (
          <p className="text-center col-span-3 text-gray-500">
            No vehicles found 😢
          </p>
        ) : (
          filteredVehicles.map((vehicle) => (
            <Card 
              key={vehicle.id}
              id={vehicle.id}
              type="vehicles"
              image={vehicle.image}
              title={vehicle.title}
              location={vehicle.location}
              price={`$${vehicle.price} / day`}
              rating={vehicle.rating}
              buttonText="Rent Now"
            />
          ))
        )}
      </div>

    </div>
  );
}