import React from "react";
export default function Profile() {
  const user = JSON.parse(localStorage.getItem("user"));

  const handleLogout = () => {
    localStorage.removeItem("loggedIn");
    window.location.href = "/login";
  };

  return (
    <section className="flex items-center justify-center min-h-screen bg-gray-50 px-6">
      <div className="bg-white p-8 rounded-xl shadow-lg max-w-md w-full text-center">
        <h2 className="text-3xl font-bold text-blue-600 mb-4">
          Welcome, {user?.name || "User"} 🎉
        </h2>
        <p className="text-gray-600">Email: {user?.email}</p>

        <button
          onClick={handleLogout}
          className="mt-6 bg-red-500 text-white px-6 py-2 rounded-md hover:bg-red-600 transition"
        >
          Logout
        </button>
      </div>
    </section>
  );
}
