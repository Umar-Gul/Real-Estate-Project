import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { FaHome, FaHandshake, FaShieldAlt } from "react-icons/fa";
import { FaStar } from "react-icons/fa";
import properties from "../data/properties";
import React from "react";
export default function Home() {
  const featured = properties.slice(0, 3); // first 3 as featured
  const [heroLoaded, setHeroLoaded] = useState(false);
  const [imageLoaded, setImageLoaded] = useState({});

  // Preload hero background
  useEffect(() => {
    const img = new Image();
    img.src = "https://picsum.photos/1600/900?real-estate";
    img.onload = () => setHeroLoaded(true);
  }, []);

  return (
    <div className="bg-gray-50">
      {/* Hero Section */}
      <section
        className="h-[70vh] flex items-center justify-center bg-cover bg-center relative"
        style={{
          backgroundImage: heroLoaded
            ?"url('https://picsum.photos/400/250?random=1')"
            : "none",
        }}
      >
        {!heroLoaded && (
          <div className="absolute inset-0 flex items-center justify-center bg-gray-200">
            <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
          </div>
        )}

        {heroLoaded && (
          <>
            <div className="absolute inset-0 bg-black bg-opacity-50"></div>
            <div className="relative z-10 text-center text-white max-w-2xl px-6">
              <h1 className="text-4xl md:text-6xl font-bold leading-tight">
                Find Your Dream Property with{" "}
                <span className="text-blue-400">Future Vission Marketing</span>
              </h1>
              <p className="mt-4 text-lg md:text-xl text-gray-200">
                Explore the best apartments, houses, and plots in Pakistan.
              </p>
              <Link
                to="/properties"
                className="mt-6 inline-block bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold text-lg hover:bg-blue-700 transition shadow-lg"
              >
                Browse Properties
              </Link>
            </div>
          </>
        )}
      </section>

      {/* Featured Properties */}
      <section className="py-16 px-6 md:px-12 lg:px-20">
        <h2 className="text-3xl font-bold text-center text-blue-700 mb-12">
          Featured Properties
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {featured.map((property) => (
            <div
              key={property.id}
              className="bg-white rounded-xl shadow-md hover:shadow-xl transition transform hover:-translate-y-1 p-4"
            >
              {!imageLoaded[property.id] && (
                <div className="w-full h-56 bg-gray-300 rounded-lg animate-pulse"></div>
              )}
              <img
                src={property.image}
                alt={property.title}
                className={`w-full h-56 object-cover rounded-lg transition ${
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

        <div className="text-center mt-12">
          <Link
            to="/properties"
            className="bg-gray-800 text-white px-6 py-3 rounded-lg font-semibold hover:bg-gray-900 transition shadow-md"
          >
            View All Properties
          </Link>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-white px-6 md:px-12 lg:px-20">
        <h2 className="text-3xl font-bold text-center text-blue-700 mb-12">
          Why Choose Us
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 text-center">
          {/* Card 1 */}
          <div className="p-6 bg-gray-50 rounded-xl shadow hover:shadow-lg transition">
            <FaHome className="text-blue-600 text-5xl mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">Wide Range of Properties</h3>
            <p className="text-gray-600">
              From luxurious houses to affordable plots, we have options that
              suit every budget and lifestyle.
            </p>
          </div>

          {/* Card 2 */}
          <div className="p-6 bg-gray-50 rounded-xl shadow hover:shadow-lg transition">
            <FaHandshake className="text-blue-600 text-5xl mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">Trusted by Clients</h3>
            <p className="text-gray-600">
              With years of experience, we have built trust by helping thousands
              find their dream property.
            </p>
          </div>

          {/* Card 3 */}
          <div className="p-6 bg-gray-50 rounded-xl shadow hover:shadow-lg transition">
            <FaShieldAlt className="text-blue-600 text-5xl mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">Secure Investments</h3>
            <p className="text-gray-600">
              We ensure transparency and security so your investment is always
              safe and profitable.
            </p>
          </div>
        </div>
      </section>

       <section className="bg-gray-50 py-16">
        <h2 className="text-3xl font-bold text-center text-blue-700 mb-12">
          What Our Clients Say
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 px-6 md:px-20">
          {/* Testimonial 1 */}
          <div className="bg-white rounded-xl shadow-lg p-6 text-center hover:shadow-2xl transition">
            <img
              src="https://randomuser.me/api/portraits/men/45.jpg"
              alt="Client"
              className="w-20 h-20 rounded-full mx-auto mb-4 border-4 border-blue-600"
            />
            <h3 className="text-lg font-semibold text-gray-800">
              Ahmed Khan
            </h3>
            <p className="text-sm text-gray-500 mb-4">Businessman</p>
            <p className="text-gray-600 mb-4">
              "The team was very professional and helped me find my dream
              home in Islamabad. Highly recommended!"
            </p>
            <div className="flex justify-center text-yellow-500">
              {[...Array(5)].map((_, i) => (
                <FaStar key={i} />
              ))}
            </div>
          </div>

          {/* Testimonial 2 */}
          <div className="bg-white rounded-xl shadow-lg p-6 text-center hover:shadow-2xl transition">
            <img
              src="https://randomuser.me/api/portraits/women/65.jpg"
              alt="Client"
              className="w-20 h-20 rounded-full mx-auto mb-4 border-4 border-blue-600"
            />
            <h3 className="text-lg font-semibold text-gray-800">
              Sarah Malik
            </h3>
            <p className="text-sm text-gray-500 mb-4">Doctor</p>
            <p className="text-gray-600 mb-4">
              "Smooth process from start to finish. Their services saved me
              so much time and effort!"
            </p>
            <div className="flex justify-center text-yellow-500">
              {[...Array(4)].map((_, i) => (
                <FaStar key={i} />
              ))}
              <FaStar className="text-gray-300" />
            </div>
          </div>

          {/* Testimonial 3 */}
          <div className="bg-white rounded-xl shadow-lg p-6 text-center hover:shadow-2xl transition">
            <img
              src="https://randomuser.me/api/portraits/men/33.jpg"
              alt="Client"
              className="w-20 h-20 rounded-full mx-auto mb-4 border-4 border-blue-600"
            />
            <h3 className="text-lg font-semibold text-gray-800">
              Ali Raza
            </h3>
            <p className="text-sm text-gray-500 mb-4">Software Engineer</p>
            <p className="text-gray-600 mb-4">
              "Great experience overall! Their property listings are
              top-notch and very transparent."
            </p>
            <div className="flex justify-center text-yellow-500">
              {[...Array(5)].map((_, i) => (
                <FaStar key={i} />
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
    
  );
}
