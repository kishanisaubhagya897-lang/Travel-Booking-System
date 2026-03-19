import { useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";

export default function Login() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      const res = await API.post("/auth/login", { email, password });

      localStorage.setItem("token", res.data.token);

      alert("Login Successful ✅");
      navigate("/");
    } catch (err) {
      alert("Invalid Credentials ❌");
    }
  };

  return (
        <div className="min-h-screen flex justify-center items-center bg-gradient-to-br from-primary via-slate-800 to-black p-6">

      <div className="bg-white/90 backdrop-blur-lg p-8 rounded-2xl shadow-2xl w-full max-w-md">

        <h1 className="text-3xl font-bold mb-6 text-center text-primary">
          Welcome Back 👋
        </h1>

        {/* Email */}
        <input
          type="email"
          placeholder="Email"
          className="w-full p-3 border rounded-lg mb-4 focus:ring-2 focus:ring-accent outline-none"
          onChange={(e) => setEmail(e.target.value)}
        />

        {/* Password */}
        <input
          type="password"
          placeholder="Password"
          className="w-full p-3 border rounded-lg mb-4 focus:ring-2 focus:ring-accent outline-none"
          onChange={(e) => setPassword(e.target.value)}
        />

        {/* Button */}
        <button
          onClick={handleLogin}
          className="w-full bg-gradient-to-r from-accent to-cyan-400 py-3 rounded-lg font-bold text-black hover:opacity-90 transition"
        >
          Login
        </button>

        {/* Signup Link */}
        <p className="text-center mt-4 text-gray-600">
          Don<sup>'</sup>t have an account?{" "}
          <span 
            onClick={() => navigate("/register")}
            className="text-accent font-semibold cursor-pointer hover:underline"
          >
            Sign up
          </span>
        </p>

      </div>
    </div>
  );
}