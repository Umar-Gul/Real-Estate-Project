import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaClock } from "react-icons/fa";
import React from "react";
export default function Contact() {
  return (
    <section className="bg-gray-50 text-gray-800">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-700 to-blue-500 text-white py-20 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative z-10 max-w-3xl mx-auto px-6">
          <h1 className="text-4xl md:text-5xl font-extrabold leading-tight">
            Contact <span className="text-yellow-300">Future Vision Marketing</span>
          </h1>
          <p className="mt-4 text-lg md:text-xl opacity-90">
            We’re here to help! Reach out to us with any questions or property
            inquiries.
          </p>
        </div>
      </div>

      {/* Contact Info + Form */}
      <div className="max-w-7xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-12">
        {/* Left: Contact Info */}
        <div>
          <h2 className="text-3xl font-bold text-blue-700 mb-6">Get in Touch</h2>
          <p className="text-gray-600 mb-8">
            Whether you're looking for your dream property or need expert
            investment advice, our team is ready to assist you.
          </p>

          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <FaMapMarkerAlt className="text-blue-600 text-2xl mt-1" />
              <div>
                <h3 className="font-semibold text-lg">Office Address</h3>
                <p className="text-gray-600">G-11 Markaz, Islamabad, Pakistan</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <FaPhoneAlt className="text-blue-600 text-2xl mt-1" />
              <div>
                <h3 className="font-semibold text-lg">Phone</h3>
                <p className="text-gray-600">+92 300 1234567</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <FaEnvelope className="text-blue-600 text-2xl mt-1" />
              <div>
                <h3 className="font-semibold text-lg">Email</h3>
                <p className="text-gray-600">info@futurevision.com</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <FaClock className="text-blue-600 text-2xl mt-1" />
              <div>
                <h3 className="font-semibold text-lg">Working Hours</h3>
                <p className="text-gray-600">Mon - Sat: 9:00 AM - 6:00 PM</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Contact Form */}
        <div className="bg-white rounded-2xl shadow-md p-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Send Us a Message</h2>
          <form className="space-y-6">
            <input
              type="text"
              placeholder="Full Name"
              className="w-full border px-4 py-3 rounded-lg focus:ring-2 focus:ring-blue-500"
              required
            />
            <input
              type="email"
              placeholder="Email Address"
              className="w-full border px-4 py-3 rounded-lg focus:ring-2 focus:ring-blue-500"
              required
            />
            <input
              type="text"
              placeholder="Subject"
              className="w-full border px-4 py-3 rounded-lg focus:ring-2 focus:ring-blue-500"
            />
            <textarea
              placeholder="Your Message"
              rows="5"
              className="w-full border px-4 py-3 rounded-lg focus:ring-2 focus:ring-blue-500"
              required
            ></textarea>
            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>

      {/* Google Map */}
      <div className="w-full h-96">
        <iframe
          title="map"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3311.106665500675!2d73.0119!3d33.6844!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38df951e0b77f7c3%3A0xa2a0344c87f8b5f9!2sIslamabad!5e0!3m2!1sen!2s!4v1699888888888"
          width="100%"
          height="100%"
          allowFullScreen=""
          loading="lazy"
          className="rounded-t-2xl border-0"
        ></iframe>
      </div>
    </section>
  );
}
