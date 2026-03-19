import { useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";

export default function Register() {

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleRegister = async () => {
    try {
      await API.post("/auth/register", { name, email, password });
      alert("Registered Successfully ✅");
      navigate("/login");
    } catch (err) {
      alert("Error registering ❌");
    }
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-gradient-to-br from-primary via-slate-800 to-black p-6">

      <div className="bg-white/90 backdrop-blur-lg p-8 rounded-2xl shadow-2xl w-full max-w-md">

        <h1 className="text-3xl font-bold mb-6 text-center text-primary">
          Create Account 🚀
        </h1>

        {/* name */}
        <input
          type="text"
          placeholder="Name Here.."
          className="w-full p-3 border rounded-lg mb-4 focus:ring-2 focus:ring-accent outline-none"
          onChange={(e) => setName(e.target.value)}
        />

        {/* Email */}
        <input
          type="email"
          placeholder="Email Here.."
          className="w-full p-3 border rounded-lg mb-4 focus:ring-2 focus:ring-accent outline-none"
          onChange={(e) => setEmail(e.target.value)}
        />

        {/* Password */}
        <input
          type="password"
          placeholder="Password Here.."
          className="w-full p-3 border rounded-lg mb-4 focus:ring-2 focus:ring-accent outline-none"
          onChange={(e) => setPassword(e.target.value)}
        />

        {/* Button */}
        <button
          onClick={handleRegister}
          className="w-full bg-gradient-to-r from-accent to-cyan-400 py-3 rounded-lg font-bold text-black hover:opacity-90 transition"
        >
          Register
        </button>

        {/* Login Link */}
        <p className="text-center mt-4 text-gray-600">
          Already have an account?{" "}
          <span 
            onClick={() => navigate("/login")}
            className="text-accent font-semibold cursor-pointer hover:underline"
          >
            Login
          </span>
        </p>

      </div>
    </div>
  );
}