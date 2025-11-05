import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login({ setIsAuthenticated }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSignup, setIsSignup] = useState(false);
  const navigate = useNavigate();

  const handleAuth = async (e) => {
  e.preventDefault();

  if (!email || !password) {
    alert("Please fill in both fields.");
    return;
  }

  if (isSignup) {
    try {
      const res = await fetch("http://localhost:5000/api/auth/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Signup failed");

      alert(data.message);
      setIsSignup(false);
    } catch (error) {
      alert(error.message);
    }
  } else {
    try {
      const res = await fetch("http://localhost:5000/api/users/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Login failed");

      setIsAuthenticated(true);
      navigate("/home");
    } catch (error) {
      alert(error.message);
    }
  }
};


  return (
    <div className="flex flex-col items-center justify-center min-h-screen text-center bg-black">
      <div className="border border-gray-700 rounded-2xl p-10 shadow-lg w-[90%] md:w-[400px] bg-[#0d0d0d]/70 backdrop-blur-md">
        <h1 className="text-4xl font-bold mb-6 text-blue-400">
          {isSignup ? "Create Account" : "Welcome Back"}
        </h1>
        <p className="text-gray-400 mb-8">
          {isSignup ? "Sign up to get started with HomeSecure" : "Login to continue to HomeSecure"}
        </p>

        <form onSubmit={handleAuth} className="space-y-4">
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full bg-black border border-gray-600 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-blue-400"
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full bg-black border border-gray-600 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-blue-400"
          />
          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 rounded-lg px-4 py-2 text-white border border-gray-700 transition"
          >
            {isSignup ? "Sign Up" : "Login"}
          </button>
        </form>

        <p className="text-gray-400 mt-6 text-sm">
          {isSignup ? (
            <>
              Already have an account?{" "}
              <span
                onClick={() => setIsSignup(false)}
                className="text-blue-400 cursor-pointer hover:underline"
              >
                Login
              </span>
            </>
          ) : (
            <>
              Don’t have an account?{" "}
              <span
                onClick={() => setIsSignup(true)}
                className="text-blue-400 cursor-pointer hover:underline"
              >
                Sign Up
              </span>
            </>
          )}
        </p>
      </div>
    </div>
  );
}
