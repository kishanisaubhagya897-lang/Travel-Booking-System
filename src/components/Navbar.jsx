import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {

  const navigate = useNavigate();

  const token = localStorage.getItem("token");

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <nav className="bg-primary text-white px-8 py-4 flex justify-between items-center shadow-lg">

      {/* Logo */}
      <h1 className="text-2xl font-bold text-accent cursor-pointer" onClick={() => navigate("/")}>
        TravelEase
      </h1>

      {/* Navigation Links */}
      <div className="space-x-6 flex items-center">
        <Link to="/" className="hover:text-accent">Home</Link>
        <Link to="/hotels" className="hover:text-accent">Hotels</Link>
        <Link to="/vehicles" className="hover:text-accent">Vehicles</Link>
        <Link to="/agents" className="hover:text-accent">Agents</Link>
        <Link to="/dashboard" className="hover:text-accent">Dashboard</Link>

        {/* Conditional Buttons */}
        {!token ? (
          <>
            <Link to="/login" className="hover:text-accent">Login</Link>
            <Link to="/register" className="hover:text-accent">Register</Link>
          </>
        ) : (
          <button 
            onClick={handleLogout}
            className="bg-red-500 px-4 py-2 rounded-lg hover:bg-red-600 transition"
          >
            Logout
          </button>
        )}
      </div>

    </nav>
  );
}