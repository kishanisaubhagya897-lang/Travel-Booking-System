import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Hotels from "./pages/Hotels";
import Vehicles from "./pages/Vehicles";
import Agents from "./pages/Agents";
import Navbar from "./components/Navbar";
import VehicleDetails from "./pages/VehicleDetails";
import AgentDetails from "./pages/AgentDetails";
import Booking from "./pages/Booking";
import Login from "./pages/Login";
import Register from "./pages/Register";
import PrivateRoute from "./components/PrivateRoute";
import Dashboard from "./pages/Dashboard";
import HotelDetails from "./pages/HotelDetails";
import Footer from "./components/Footer";

function App() {
  return (
    <Router>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/vehicles/:id" element={<VehicleDetails />} />
        <Route path="/agents/:id" element={<AgentDetails />} />
        <Route path="/booking/:type/:id" element={<PrivateRoute><Booking /> </PrivateRoute>} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/hotels/:id" element={<HotelDetails />} />
        <Route path="/hotels" element={<PrivateRoute><Hotels /></PrivateRoute>} />
        <Route path="/vehicles" element={<PrivateRoute><Vehicles /></PrivateRoute>} />
        <Route path="/agents" element={<PrivateRoute><Agents /></PrivateRoute>} />
        <Route path="/dashboard" element={<PrivateRoute><Dashboard /></PrivateRoute>} />
      </Routes>

      <Footer/>
    </Router>
  );
}

export default App;