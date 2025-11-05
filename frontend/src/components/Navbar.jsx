import React from "react";
import { Link, useLocation } from "react-router-dom";
import { LogOut, Home, ScanFace, Info, Mail } from "lucide-react"; // modern icons

export default function Navbar({ setIsAuthenticated }) {
  const location = useLocation();

  const navItems = [
    { name: "Home", path: "/home", icon: <Home size={18} /> },
    { name: "Scan", path: "/scan", icon: <ScanFace size={18} /> },
    { name: "About", path: "/about", icon: <Info size={18} /> },
    { name: "Contact", path: "/contact", icon: <Mail size={18} /> },
  ];

  return (
    <nav className="fixed top-4 left-1/2 transform -translate-x-1/2 w-[90%] md:w-[80%] bg-gradient-to-r from-[#0a0a0a]/70 via-[#0c0c0c]/60 to-[#0a0a0a]/70 backdrop-blur-xl border border-gray-800/60 shadow-[0_0_25px_rgba(59,130,246,0.15)] rounded-2xl flex items-center justify-between px-6 py-3 z-50">
      
      {/* Brand */}
      <h1 className="text-2xl font-extrabold bg-gradient-to-r from-blue-400 via-cyan-400 to-purple-500 bg-clip-text text-transparent tracking-wide drop-shadow-[0_0_8px_rgba(59,130,246,0.6)] hover:scale-105 transition-transform">
        HomeSecure
      </h1>

      {/* Nav links */}
      <div className="hidden md:flex items-center space-x-8">
        {navItems.map(({ name, path, icon }) => (
          <Link
            key={path}
            to={path}
            className={`relative flex items-center space-x-1 px-3 py-1 text-sm font-medium ${
              location.pathname === path ? "text-blue-400" : "text-gray-300 hover:text-blue-400"
            } transition-all`}
          >
            <span className="text-blue-400/80 group-hover:text-blue-400">{icon}</span>
            <span>{name}</span>
            {location.pathname === path && (
              <span className="absolute bottom-0 left-0 w-full h-[2px] bg-gradient-to-r from-blue-400 via-cyan-400 to-purple-500 rounded-full shadow-[0_0_10px_rgba(59,130,246,0.7)] animate-pulse"></span>
            )}
          </Link>
        ))}
      </div>

      {/* Logout Button */}
      <button
        onClick={() => {
          setIsAuthenticated(false);
          localStorage.removeItem("isAuthenticated");
        }}
        className="flex items-center space-x-2 border border-blue-500/50 px-4 py-1.5 rounded-xl bg-gradient-to-r from-blue-500/10 to-purple-500/10 hover:from-blue-500/20 hover:to-purple-500/20 text-blue-400 font-semibold text-sm hover:shadow-[0_0_15px_rgba(59,130,246,0.4)] transition-all"
      >
        <LogOut size={16} />
        <span>Sign Out</span>
      </button>
    </nav>
  );
}
