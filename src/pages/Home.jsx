import { useNavigate } from "react-router-dom";

export default function Home() {

  const navigate = useNavigate();

  return (
    <div>

      {/* 🌴 HERO */}
      <div 
        className="h-[90vh] bg-cover bg-center flex items-center justify-center relative"
        style={{
          backgroundImage: `url("https://images.unsplash.com/photo-1507525428034-b723cf961d3e")`
        }}
      >
        <div className="absolute inset-0 bg-black/60"></div>

        <div className="relative text-center text-white z-10 px-6">
          <h1 className="text-5xl font-bold mb-4">
            Discover Your Next Adventure 🌍
          </h1>

          <p className="text-lg mb-6">
            Hotels, Vehicles & Tours — all in one platform
          </p>

          <button 
            onClick={() => navigate("/hotels")}
            className="bg-accent px-8 py-3 rounded-lg text-black font-bold hover:scale-105 transition"
          >
            Start Exploring
          </button>
        </div>
      </div>

      {/* 🏨 FEATURED SERVICES */}
      <div className="py-16 bg-soft">

        <h2 className="text-3xl font-bold text-center mb-12">
          Explore Our Services
        </h2>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto px-6">

          <div 
            onClick={() => navigate("/hotels")}
            className="cursor-pointer bg-white rounded-2xl shadow hover:shadow-2xl transition overflow-hidden"
          >
            <img src="https://images.unsplash.com/photo-1566073771259-6a8506099945" className="h-48 w-full object-cover"/>
            <div className="p-6">
              <h3 className="text-xl font-bold mb-2">Luxury Hotels</h3>
              <p className="text-gray-600">Find the best places to stay</p>
            </div>
          </div>

          <div 
            onClick={() => navigate("/vehicles")}
            className="cursor-pointer bg-white rounded-2xl shadow hover:shadow-2xl transition overflow-hidden"
          >
            <img src="https://images.unsplash.com/photo-1503376780353-7e6692767b70" className="h-48 w-full object-cover"/>
            <div className="p-6">
              <h3 className="text-xl font-bold mb-2">Vehicle Rentals</h3>
              <p className="text-gray-600">Travel with comfort and style</p>
            </div>
          </div>

          <div 
            onClick={() => navigate("/agents")}
            className="cursor-pointer bg-white rounded-2xl shadow hover:shadow-2xl transition overflow-hidden"
          >
            <img src="https://images.unsplash.com/photo-1526772662000-3f88f10405ff" className="h-48 w-full object-cover"/>
            <div className="p-6">
              <h3 className="text-xl font-bold mb-2">Tour Guides</h3>
              <p className="text-gray-600">Explore with experienced guides</p>
            </div>
          </div>

        </div>
      </div>

      {/* 📊 STATS SECTION */}
      <div className="bg-primary text-white py-16 text-center">

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">

          <div>
            <h2 className="text-4xl font-bold">500+</h2>
            <p className="text-gray-300">Happy Customers</p>
          </div>

          <div>
            <h2 className="text-4xl font-bold">100+</h2>
            <p className="text-gray-300">Hotels Available</p>
          </div>

          <div>
            <h2 className="text-4xl font-bold">50+</h2>
            <p className="text-gray-300">Tour Packages</p>
          </div>

        </div>

      </div>

      {/* ✨ CALL TO ACTION */}
      <div className="py-16 bg-soft text-center">

        <h2 className="text-3xl font-bold mb-4">
          Ready to Start Your Journey? ✈️
        </h2>

        <p className="text-gray-600 mb-6">
          Book your trip today and explore Sri Lanka like never before
        </p>

        <button 
          onClick={() => navigate("/vehicles")}
          className="bg-accent px-8 py-3 rounded-lg font-bold text-black hover:scale-105 transition"
        >
          Book Now
        </button>

      </div>

    </div>
  );
}