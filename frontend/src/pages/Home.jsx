import React from "react";
import { Link } from "react-router-dom";
import face from "../assets/face.jpg";

export default function Home() {
  return (
    <div className="relative flex flex-col items-center justify-center min-h-[90vh] bg-gradient-to-b from-black via-[#0a0a0a] to-[#050505] text-white overflow-hidden">
      {/* Decorative blurred gradient circles */}
      <div className="absolute top-20 left-20 w-72 h-72 bg-blue-500/30 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-20 right-20 w-80 h-80 bg-purple-500/20 rounded-full blur-3xl animate-pulse"></div>

      {/* Content section */}
      <div className="relative z-10 flex flex-col items-center justify-center text-center p-6 md:p-10 space-y-8">
        {/* Hero Image */}
        <div className="relative">
          <img
            src={face}
            alt="AI Face Emotion Banner"
            className="w-64 md:w-96 rounded-2xl border border-gray-700 shadow-[0_0_20px_rgba(59,130,246,0.4)] hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 rounded-2xl bg-gradient-to-t from-black/60 to-transparent"></div>
        </div>

        {/* Headline */}
        <h1 className="text-4xl md:text-6xl font-extrabold bg-gradient-to-r from-blue-400 via-cyan-400 to-purple-500 bg-clip-text text-transparent drop-shadow-[0_2px_6px_rgba(0,0,0,0.6)]">
          AI That Understands Your Emotions
        </h1>

        {/* Subtext */}
        <p className="text-gray-300 max-w-2xl text-base md:text-lg leading-relaxed">
          HomeSecure harnesses the power of deep learning to decode human
          expressions in real-time. Upload your image or use your webcam to see
          how AI perceives your emotions — because every face tells a story.
        </p>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 mt-4">
          <Link
            to="/scan"
            className="bg-blue-600 hover:bg-blue-700 border border-gray-700 px-8 py-3 rounded-xl font-semibold text-white shadow-lg shadow-blue-600/20 transition transform hover:scale-105"
          >
            Start Scanning
          </Link>

          <Link
            to="/about"
            className="border border-blue-500 text-blue-400 hover:bg-blue-600/20 px-8 py-3 rounded-xl font-semibold transition transform hover:scale-105"
          >
            Learn More
          </Link>
        </div>
      </div>

      {/* Bottom gradient glow */}
      <div className="absolute bottom-0 w-full h-32 bg-gradient-to-t from-blue-600/10 to-transparent"></div>
    </div>
  );
}
