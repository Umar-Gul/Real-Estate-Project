import { useParams, Link } from "react-router-dom";
import { useState } from "react";
import properties from "../data/properties";
import React from "react";
export default function PropertyDetail() {
  const { id } = useParams();
  const property = properties.find((p) => p.id === Number(id));
  const [currentIndex, setCurrentIndex] = useState(0);

  if (!property) {
    return (
      <section className="flex flex-col items-center justify-center min-h-screen">
        <h2 className="text-2xl font-bold text-red-600 mb-4">
          Property Not Found
        </h2>
        <Link
          to="/properties"
          className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
        >
          Back to Properties
        </Link>
      </section>
    );
  }

  // Carousel Navigation
  const nextSlide = () => {
    setCurrentIndex((prev) =>
      prev === property.images.length - 1 ? 0 : prev + 1
    );
  };

  const prevSlide = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? property.images.length - 1 : prev - 1
    );
  };

  return (
    <section className="min-h-screen bg-gray-50">
      {/* Carousel */}
      <div className="relative h-[60vh] bg-black">
        <img
          src={property.images[currentIndex]}
          alt={property.title}
          className="w-full h-full object-cover"
        />
        {/* Overlay Title */}
        <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white drop-shadow-lg">
            {property.title}
          </h1>
        </div>

        {/* Navigation Buttons */}
        <button
          onClick={prevSlide}
          className="absolute top-1/2 left-6 transform -translate-y-1/2 bg-white/70 p-3 rounded-full hover:bg-white shadow-md"
        >
          ◀
        </button>
        <button
          onClick={nextSlide}
          className="absolute top-1/2 right-6 transform -translate-y-1/2 bg-white/70 p-3 rounded-full hover:bg-white shadow-md"
        >
          ▶
        </button>
      </div>

      {/* Content */}
      <div className="max-w-6xl mx-auto p-8 grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Left Section */}
        <div className="md:col-span-2">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">
            About this property
          </h2>
          <p className="text-gray-600 leading-relaxed mb-6">
            {property.description}
          </p>

          <h3 className="text-xl font-semibold text-gray-800 mb-3">
            Features
          </h3>
          <ul className="grid grid-cols-2 gap-4 text-gray-700">
            <li>📍 Location: {property.location}</li>
            <li>💰 Price: PKR {property.price.toLocaleString()}</li>
            <li>🛏 Bedrooms: {property.bedrooms}</li>
            <li>🛁 Bathrooms: {property.bathrooms}</li>
            <li>📐 Size: {property.size}</li>
            <li>🏗 Year Built: {property.year}</li>
          </ul>
        </div>

        {/* Sidebar */}
        <div className="bg-white p-6 rounded-xl shadow-md sticky top-24 h-fit">
          <h3 className="text-xl font-bold text-gray-800 mb-4">
            Price:{" "}
            <span className="text-blue-600">
              PKR {property.price.toLocaleString()}
            </span>
          </h3>
          <button className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition">
            Contact Agent
          </button>
          <p className="text-sm text-gray-500 mt-4">
            Have questions? Reach out to our sales team for more information
            about this property.
          </p>
        </div>
      </div>
    </section>
  );
}
