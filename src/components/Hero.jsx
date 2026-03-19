import { useNavigate } from "react-router-dom";

export default function Hero() {
  const navigate = useNavigate();
  return (
    <div className="h-[90vh] bg-gradient-to-r from-primary to-slate-800 flex items-center justify-center text-center text-white">

      <div>
        <h1 className="text-5xl font-bold mb-6">
          Book Hotels, Vehicles & Tours Easily
        </h1>

        <p className="text-lg mb-6 text-gray-300">
          Your all-in-one travel booking platform
        </p>

        <button 
           onClick={() => navigate("/Register")}
            className="bg-accent text-black px-6 py-3 rounded-xl hover:scale-105 transition">
          Explore Now
        </button>
      </div>

    </div>
  );
}