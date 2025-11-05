import React from "react";
import { Mail, Github, Linkedin, Heart } from "lucide-react";

export default function Footer() {
  return (
    <footer className="mt-auto bg-gradient-to-r from-[#0a0a0a]/70 via-[#0d0d0d]/60 to-[#0a0a0a]/70 border-t border-gray-800/60 backdrop-blur-xl shadow-[0_-2px_20px_rgba(59,130,246,0.1)]">
      <div className="max-w-6xl mx-auto px-6 py-10 flex flex-col md:flex-row justify-between items-center md:items-start space-y-8 md:space-y-0 text-gray-400">
        
        {/* Left Section - Branding */}
        <div className="text-center md:text-left max-w-sm">
          <h2 className="text-2xl font-extrabold bg-gradient-to-r from-blue-400 via-cyan-400 to-purple-500 bg-clip-text text-transparent">
            HomeSecure
          </h2>
          <p className="text-gray-500 text-sm mt-3">
            HomeSecure helps AI understand the language of human emotions.
            By combining deep learning with empathy, we aim to make technology truly human-aware.
          </p>
        </div>

        {/* Middle Section - Emotion Categories */}
        <div className="flex flex-col items-center md:items-start space-y-2">
          <h3 className="text-blue-400 font-semibold text-sm uppercase tracking-widest">
            Emotions We Detect
          </h3>
          <div className="flex flex-wrap gap-3 mt-2 text-gray-400">
            {[" Happy", " Sad", " Angry", " Surprised", "Neutral", " Fear"].map((emotion) => (
              <span
                key={emotion}
                className="border border-gray-700 px-3 py-1 rounded-full text-xs hover:border-blue-400 hover:text-blue-400 transition-all duration-300"
              >
                {emotion}
              </span>
            ))}
          </div>
        </div>

        {/* Right Section - Newsletter */}
        <div className="text-center md:text-right max-w-xs w-full">
          <h3 className="text-blue-400 font-semibold text-sm uppercase tracking-widest mb-3">
            Stay Connected
          </h3>
          <p className="text-gray-500 text-sm mb-3">
            Subscribe to get updates about new features and AI improvements.
          </p>
          <form
            onSubmit={(e) => e.preventDefault()}
            className="flex items-center justify-center md:justify-end space-x-2"
          >
            <input
              type="email"
              placeholder="Enter your email"
              className="bg-black border border-gray-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-blue-400 w-40 md:w-48"
            />
            <button
              type="submit"
              className="bg-blue-600 hover:bg-blue-700 px-3 py-2 rounded-lg text-sm font-semibold transition-all"
            >
              Join
            </button>
          </form>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800 text-center py-3 text-gray-500 text-xs flex flex-col md:flex-row justify-center items-center space-y-2 md:space-y-0 md:space-x-2">
        <span>© {new Date().getFullYear()} HomeSecure. Built with</span>
        <Heart size={14} className="text-blue-400 animate-pulse" />
        <span>by Rachit Upadhyay</span>
        <div className="flex space-x-4 ml-4">
          <a href="mailto:info@HomeSecure.ai" target="_blank" rel="noreferrer">
            <Mail className="hover:text-blue-400 transition" size={16} />
          </a>
          <a href="https://github.com/" target="_blank" rel="noreferrer">
            <Github className="hover:text-blue-400 transition" size={16} />
          </a>
          <a href="https://linkedin.com/" target="_blank" rel="noreferrer">
            <Linkedin className="hover:text-blue-400 transition" size={16} />
          </a>
        </div>
      </div>
    </footer>
  );
}
