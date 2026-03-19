import { useNavigate } from "react-router-dom";
import { FaHotel, FaCar, FaMapMarkedAlt, FaStar } from "react-icons/fa";

export default function Card({ id, image, title, location, price, rating, buttonText, type }) {
  
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/${type}/${id}`);
  };

  // 🎯 Select icon based on type
  const getIcon = () => {
    if (type === "hotels") return <FaHotel />;
    if (type === "vehicles") return <FaCar />;
    if (type === "agents") return <FaMapMarkedAlt />;
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden 
    hover:shadow-2xl hover:-translate-y-2 transition duration-300 cursor-pointer">

      {/* 🖼 Image */}
      <div className="relative">
        <img 
          src={image || "https://via.placeholder.com/400x300?text=No+Image"} 
          alt={title} 
          className="w-full h-48 object-cover"
          onError={(e) => {
            e.target.src = "https://via.placeholder.com/400x300?text=Image+Error";
          }}
        />

        {/* ⭐ Rating Badge */}
        {rating && (
          <div className="absolute top-3 right-3 bg-white px-2 py-1 rounded shadow flex items-center gap-1 text-sm font-semibold">
            <FaStar className="text-yellow-400" />
            {rating}
          </div>
        )}
      </div>

      {/* 📦 Content */}
      <div className="p-5">

        {/* Title + Icon */}
        <div className="flex items-center gap-2 mb-1 text-primary">
          <span className="text-accent text-lg">
            {getIcon()}
          </span>
          <h2 className="text-lg font-bold">{title}</h2>
        </div>

        {/* Location */}
        {location && (
          <p className="text-gray-500 text-sm mb-3">
            📍 {location}
          </p>
        )}

        {/* Price */}
        <div className="flex justify-between items-center mb-4">
          <span className="text-accent font-bold text-lg">
            {price}
          </span>
        </div>

        {/* Button */}
        <button 
          onClick={handleClick}
          className="w-full bg-gradient-to-r from-accent to-cyan-400 
          text-black py-2 rounded-lg font-semibold hover:opacity-90 transition"
        >
          {buttonText || "Book Now"}
        </button>

      </div>
    </div>
  );
}