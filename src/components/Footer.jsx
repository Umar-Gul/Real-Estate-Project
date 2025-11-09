import { Link } from "react-router-dom";
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin } from "react-icons/fa";
import React from "react";
export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 pt-12 pb-6">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Brand Info */}
        <div>
          <h2 className="text-2xl font-bold text-white mb-4">
            Future Vision Marketing
          </h2>
          <p className="text-gray-400">
            Your trusted partner in real estate. We help you find the best
            properties across Pakistan.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-xl font-semibold text-white mb-4">Quick Links</h3>
          <ul className="space-y-2">
            <li>
              <Link to="/" className="hover:text-blue-400 transition">
                Home
              </Link>
            </li>
            <li>
              <Link to="/about" className="hover:text-blue-400 transition">
                About
              </Link>
            </li>
            <li>
              <Link to="/properties" className="hover:text-blue-400 transition">
                Properties
              </Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-blue-400 transition">
                Contact
              </Link>
            </li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-xl font-semibold text-white mb-4">Contact</h3>
          <p className="text-gray-400">📍 Islamabad, Pakistan</p>
          <p className="text-gray-400">📞 +92 300 1234567</p>
          <p className="text-gray-400">📧 info@futurevision.com</p>
        </div>

        {/* Social Links */}
        <div>
          <h3 className="text-xl font-semibold text-white mb-4">Follow Us</h3>
          <div className="flex space-x-4">
            <a href="#" className="hover:text-blue-400 text-2xl transition">
              <FaFacebook />
            </a>
            <a href="#" className="hover:text-blue-400 text-2xl transition">
              <FaTwitter />
            </a>
            <a href="#" className="hover:text-blue-400 text-2xl transition">
              <FaInstagram />
            </a>
            <a href="#" className="hover:text-blue-400 text-2xl transition">
              <FaLinkedin />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-700 mt-10 pt-6 text-center text-gray-500">
        <p>
          © {new Date().getFullYear()} Future Vision Marketing. All rights
          reserved.
        </p>
      </div>
    </footer>
  );
}
