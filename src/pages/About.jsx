import { FaBullseye, FaEye, FaHandshake, FaUsers, FaChartLine } from "react-icons/fa";
import React from "react";
export default function About() {
  return (
    <section className="bg-gray-50 text-gray-800">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-700 to-blue-500 text-white py-20 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative z-10 max-w-3xl mx-auto px-6">
          <h1 className="text-4xl md:text-5xl font-extrabold leading-tight">
            About <span className="text-yellow-300">Future Vision Marketing</span>
          </h1>
          <p className="mt-4 text-lg md:text-xl opacity-90">
            A trusted real estate company helping people find their dream homes and investment opportunities across Pakistan.
          </p>
        </div>
      </div>

      {/* Mission & Vision with Image */}
      <div className="max-w-7xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-12 items-center">
        {/* Left Image */}
        <div className="relative">
          <img
            src="https://picsum.photos/600/400?business"
            alt="Our Team"
            className="rounded-2xl shadow-lg"
          />
          <div className="absolute -bottom-6 -left-6 bg-blue-600 text-white p-6 rounded-2xl shadow-xl">
            <h3 className="text-2xl font-bold">10+ Years</h3>
            <p className="text-sm">Of Experience</p>
          </div>
        </div>

        {/* Right Content */}
        <div>
          <h2 className="text-3xl font-bold text-blue-700 mb-6">
            Who We Are
          </h2>
          <p className="text-gray-600 leading-relaxed mb-6">
            Future Vision Marketing is a customer-focused real estate agency dedicated to making property buying and selling easier, faster, and more transparent. Our expert team ensures that every client gets the best deals, tailored to their needs.
          </p>

          <div className="grid sm:grid-cols-2 gap-6">
            <div className="flex items-start gap-3">
              <FaBullseye className="text-blue-600 text-2xl mt-1" />
              <div>
                <h3 className="font-semibold text-lg">Our Mission</h3>
                <p className="text-sm text-gray-600">
                  To deliver reliable real estate solutions with honesty and transparency.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <FaEye className="text-blue-600 text-2xl mt-1" />
              <div>
                <h3 className="font-semibold text-lg">Our Vision</h3>
                <p className="text-sm text-gray-600">
                  To be the #1 real estate brand in Pakistan with innovation and trust.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Why Choose Us */}
      <div className="bg-gray-100 py-20">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold text-blue-700 mb-12">
            Why Choose Us?
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white rounded-2xl shadow-md p-8 hover:shadow-xl hover:-translate-y-2 transition">
              <FaHandshake className="text-blue-600 text-4xl mb-4 mx-auto" />
              <h3 className="text-xl font-semibold mb-2">Trusted Partnerships</h3>
              <p className="text-gray-600">
                We work with top builders and developers to bring you the most reliable projects.
              </p>
            </div>
            <div className="bg-white rounded-2xl shadow-md p-8 hover:shadow-xl hover:-translate-y-2 transition">
              <FaUsers className="text-blue-600 text-4xl mb-4 mx-auto" />
              <h3 className="text-xl font-semibold mb-2">Customer-Centric</h3>
              <p className="text-gray-600">
                We put our clients first, offering tailored advice and 24/7 support.
              </p>
            </div>
            <div className="bg-white rounded-2xl shadow-md p-8 hover:shadow-xl hover:-translate-y-2 transition">
              <FaChartLine className="text-blue-600 text-4xl mb-4 mx-auto" />
              <h3 className="text-xl font-semibold mb-2">Proven Growth</h3>
              <p className="text-gray-600">
                A track record of successful deals and growing client satisfaction.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
