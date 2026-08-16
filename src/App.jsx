import React, { useState } from "react";

function LoginStatus() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const handleLogin = () => {
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
  };

  return (
    <div
      className={`min-h-screen flex items-center justify-center p-6 transition-all duration-500 ${
        isLoggedIn    
          ? "bg-gradient-to-br from-green-200 via-teal-200 to-cyan-200"
          : "bg-gradient-to-br from-purple-200 via-pink-200 to-orange-200"
      }`}
    >
      <div className="w-full max-w-md rounded-3xl bg-white/90 backdrop-blur-md shadow-2xl p-8 text-center border border-white">

        {isLoggedIn ? (
          <>
            {/* Logged In Icon */}
            <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-green-100 border-4 border-green-300 shadow-md">
              <span className="text-4xl text-green-600">✓</span>
            </div>

            <h1 className="text-3xl font-bold text-green-700">
              Welcome Back! 🎉
            </h1>

            <p className="mt-3 text-gray-600">
              You are successfully logged in.
            </p>

            <button
              onClick={handleLogout}
              className="mt-6 w-full rounded-xl bg-gradient-to-r from-red-500 to-pink-500 px-5 py-3 font-semibold text-white shadow-lg transition duration-300 hover:from-red-600 hover:to-pink-600 hover:scale-105 active:scale-95"
            >
              Logout
            </button>
          </>
        ) : (
          <>
            {/* Login Icon */}
            <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-purple-100 border-4 border-purple-300 shadow-md">
              <span className="text-4xl">🔐</span>
            </div>

            <h1 className="text-3xl font-bold text-purple-700">
              Welcome! 👋
            </h1>

            <p className="mt-3 text-gray-600">
              Please log in to continue.
            </p>

            <button
              onClick={handleLogin}
              className="mt-6 w-full rounded-xl bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 px-5 py-3 font-semibold text-white shadow-lg transition duration-300 hover:scale-105 hover:shadow-xl active:scale-95"
            >
              Login
            </button>
          </>
        )}
      </div>
    </div>
  );
}

export default LoginStatus;
