import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-primary text-white py-10 mt-10">

      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-3 gap-8">

        {/* Logo */}
        <div>
          <h2 className="text-2xl font-bold text-accent mb-2">
            TravelEase
          </h2>
          <p className="text-gray-300">
            Your all-in-one travel booking platform.
          </p>
        </div>

        {/* Links */}
        <div>
          <h3 className="font-bold mb-2">Quick Links</h3>
          <ul className="space-y-1 text-gray-300">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/hotels">Hotels</Link></li>
            <li><Link to="/hotels">Vehicles</Link></li>
            <li><Link to="/hotels">Agents</Link></li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="font-bold mb-2">Contact</h3>
          <p className="text-gray-300">travel@gmail.com</p>
          <p className="text-gray-300">+94 77 123 4567</p>
        </div>

      </div>

      <div className="text-center text-gray-400 mt-8">
        © 2023 TravelEase. All rights reserved.
      </div>

    </footer>
  );
}