import React from "react";
import face1 from "../assets/face1.svg";

export default function About() {
  return (
    <div className="flex flex-col md:flex-row items-center justify-center min-h-[85vh] px-6 md:px-16 bg-gradient-to-b from-black via-[#0a0a0a] to-[#050505] text-white overflow-hidden">
      
      {/* Left side - AI illustration */}
      <div className="md:w-1/2 flex justify-center mb-10 md:mb-0 relative">
        <div className="absolute w-72 h-72 bg-blue-500/20 blur-3xl rounded-full top-10 left-10 animate-pulse"></div>
        <img
          src={face1}
          alt="AI Face Illustration"
          className="relative w-72 md:w-96 rounded-2xl border border-gray-700 shadow-[0_0_25px_rgba(59,130,246,0.4)] hover:scale-105 transition-transform duration-500"
        />
      </div>

      {/* Right side - Text */}
      <div className="md:w-1/2 text-center md:text-left space-y-6 relative z-10">
        <h1 className="text-4xl md:text-5xl font-extrabold bg-gradient-to-r from-blue-400 via-cyan-400 to-purple-500 bg-clip-text text-transparent drop-shadow-lg">
          About HomeSecure
        </h1>

        <p className="text-gray-300 text-lg leading-relaxed">
          <span className="text-blue-400 font-semibold">HomeSecure</span> is an intelligent AI-powered platform 
          that can understand and interpret human facial emotions in real time. 
          It recognizes expressions such as <span className="text-blue-400">happiness, sadness, anger, surprise,</span> and more — 
          bridging the emotional gap between humans and technology.
        </p>

        {/* Our Vision Section */}
        <div className="bg-[#0d0d0d]/70 border border-gray-700 rounded-2xl p-6 shadow-md backdrop-blur-md">
          <h2 className="text-blue-400 font-semibold text-xl mb-3">Our Vision</h2>
          <p className="text-gray-300 leading-relaxed">
            We believe that technology should not only think — it should feel.  
            HomeSecure aims to create emotionally intelligent systems that can empathize with users, 
            adapt to their moods, and foster more meaningful human–AI interactions.
          </p>
          <p className="text-gray-400 mt-3">
            From virtual classrooms that understand student engagement to healthcare apps that sense 
            patient well-being — HomeSecure makes machines more human-aware, 
            intuitive, and compassionate.
          </p>
        </div>

        <div className="pt-4">
          <p className="text-gray-500 text-sm italic">
            “HomeSecure – Where AI meets empathy.”
          </p>
        </div>
      </div>
    </div>
  );
}
