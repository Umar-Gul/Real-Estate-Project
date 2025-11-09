import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import { useAuth } from "../context/AuthContext";
import React from "react";
export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleAuth = () => {
    if (user) {
      logout();
      navigate("/login");
    } else {
      navigate("/login");
    }
  };

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto flex justify-between items-center py-4 px-6">
        {/* Logo */}
        <Link to="/" className="text-2xl font-extrabold text-blue-700 tracking-wide">
          Future<span className="text-gray-800">Vission</span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-8">
          <Link to="/" className="text-gray-700 hover:text-blue-600">Home</Link>
          <Link to="/properties" className="text-gray-700 hover:text-blue-600">Properties</Link>
          <Link to="/about" className="text-gray-700 hover:text-blue-600">About</Link>
          <Link to="/contact" className="text-gray-700 hover:text-blue-600">Contact</Link>

          {user && (
            <Link to="/profile" className="text-gray-700 hover:text-blue-600">Profile</Link>
          )}

          <button
            onClick={handleAuth}
            className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 transition"
          >
            {user ? "Logout" : "Login"}
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden text-2xl text-gray-700"
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-white shadow-lg px-6 py-4 space-y-4">
          <Link to="/" onClick={() => setMenuOpen(false)} className="block">Home</Link>
          <Link to="/properties" onClick={() => setMenuOpen(false)} className="block">Properties</Link>
          <Link to="/about" onClick={() => setMenuOpen(false)} className="block">About</Link>
          <Link to="/contact" onClick={() => setMenuOpen(false)} className="block">Contact</Link>

          {user && (
            <Link to="/profile" onClick={() => setMenuOpen(false)} className="block">Profile</Link>
          )}

          <button
            onClick={() => {
              handleAuth();
              setMenuOpen(false);
            }}
            className="w-full bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700"
          >
            {user ? "Logout" : "Login"}
          </button>
        </div>
      )}
    </nav>
  );
}
