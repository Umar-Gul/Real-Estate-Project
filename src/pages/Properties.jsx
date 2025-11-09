import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import properties from "../data/properties";
import React from "react";
export default function Properties() {
  const [location, setLocation] = useState("All");
  const [maxPrice, setMaxPrice] = useState("");
  const [sortBy, setSortBy] = useState("default");
  const [search, setSearch] = useState("");
  const [imageLoaded, setImageLoaded] = useState({});
  const [loading, setLoading] = useState(true);
  const [visibleCount, setVisibleCount] = useState(6);

  // Fake loading effect (like fetching from API)
  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  // Filter properties
  let filtered = properties.filter((p) => {
    return (
      (location === "All" || p.location === location) &&
      (maxPrice === "" || p.price <= Number(maxPrice)) &&
      (search === "" ||
        p.title.toLowerCase().includes(search.toLowerCase()) ||
        p.location.toLowerCase().includes(search.toLowerCase()))
    );
  });

  // Sort properties
  if (sortBy === "low-to-high") {
    filtered = [...filtered].sort((a, b) => a.price - b.price);
  } else if (sortBy === "high-to-low") {
    filtered = [...filtered].sort((a, b) => b.price - a.price);
  } else if (sortBy === "newest") {
    filtered = [...filtered].sort((a, b) => b.id - a.id); // assumes id is incremental
  }

  const clearFilters = () => {
    setLocation("All");
    setMaxPrice("");
    setSortBy("default");
    setSearch("");
  };

  const handleLoadMore = () => {
    setVisibleCount((prev) => prev + 6);
  };

  return (
    <section className="p-8 bg-gray-50 min-h-screen">
      <h2 className="text-3xl font-bold text-center text-blue-700 mb-8">
        Explore Our Properties
      </h2>

      {/* Filters */}
      <div className="flex flex-wrap justify-center gap-4 mb-10">
        {/* Search */}
        <input
          type="text"
          placeholder="Search by title or location..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border px-4 py-2 rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 w-64"
        />

        {/* Location */}
        <select
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          className="border px-4 py-2 rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500"
        >
          <option value="All">All Locations</option>
          <option value="Islamabad">Islamabad</option>
          <option value="Lahore">Lahore</option>
          <option value="Karachi">Karachi</option>
        </select>

        {/* Max Price */}
        <input
          type="number"
          placeholder="Max Price"
          value={maxPrice}
          onChange={(e) => setMaxPrice(e.target.value)}
          className="border px-4 py-2 rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 w-36"
        />

        {/* Sort By */}
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="border px-4 py-2 rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500"
        >
          <option value="default">Sort By</option>
          <option value="low-to-high">Price: Low to High</option>
          <option value="high-to-low">Price: High to Low</option>
          <option value="newest">Newest First</option>
        </select>

        {(location !== "All" ||
          maxPrice !== "" ||
          sortBy !== "default" ||
          search !== "") && (
          <button
            onClick={clearFilters}
            className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition"
          >
            Clear Filters
          </button>
        )}
      </div>

      {/* Loader */}
      {loading ? (
        <div className="flex justify-center items-center h-64">
          <div className="w-12 h-12 border-4 border-blue-500 border-dashed rounded-full animate-spin"></div>
        </div>
      ) : filtered.length === 0 ? (
        <p className="text-center text-gray-600">No properties found.</p>
      ) : (
        <>
          {/* Property List */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.slice(0, visibleCount).map((property) => (
              <div
                key={property.id}
                className="bg-white rounded-xl shadow-md hover:shadow-xl transition transform hover:-translate-y-1 p-4"
              >
                {/* Skeleton loader */}
                {!imageLoaded[property.id] && (
                  <div className="w-full h-48 bg-gray-300 rounded-lg animate-pulse"></div>
                )}
                <img
                  src={property.image}
                  alt={property.title}
                  className={`w-full h-48 object-cover rounded-lg transition ${
                    !imageLoaded[property.id] ? "hidden" : "block"
                  }`}
                  onLoad={() =>
                    setImageLoaded((prev) => ({
                      ...prev,
                      [property.id]: true,
                    }))
                  }
                />

                <div className="mt-4">
                  <h3 className="text-xl font-semibold text-gray-800">
                    {property.title}
                  </h3>
                  <p className="text-gray-500">{property.location}</p>
                  <p className="text-blue-600 font-bold mt-2">
                    PKR {property.price.toLocaleString()}
                  </p>
                  <Link
                    to={`/properties/${property.id}`}
                    className="block mt-4 bg-blue-600 text-white text-center py-2 rounded-lg hover:bg-blue-700 transition"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {/* Load More Button */}
          {visibleCount < filtered.length && (
            <div className="flex justify-center mt-10">
              <button
                onClick={handleLoadMore}
                className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
              >
                Load More
              </button>
            </div>
          )}
        </>
      )}
    </section>
  );
}
