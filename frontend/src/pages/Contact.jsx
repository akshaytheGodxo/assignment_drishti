import React, { useState } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      alert("Please fill out all fields before submitting.");
      return;
    }
    setSubmitted(true);
    // In a real app, send data to backend or EmailJS here
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[85vh] px-6 md:px-16 bg-gradient-to-b from-black via-[#0a0a0a] to-[#050505] text-white">
      
      <div className="w-full md:w-[600px] bg-[#0d0d0d]/70 border border-gray-700 rounded-2xl p-8 shadow-lg backdrop-blur-md">
        <h1 className="text-4xl font-bold mb-4 text-center bg-gradient-to-r from-blue-400 via-cyan-400 to-purple-500 bg-clip-text text-transparent">
          Contact & Feedback
        </h1>
        <p className="text-gray-400 text-center mb-8">
          We’d love to hear your thoughts, feedback, or collaboration ideas about HomeSecure.
        </p>

        {!submitted ? (
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-gray-300 text-sm mb-1">Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="w-full bg-black border border-gray-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-blue-400"
                placeholder="Enter your name"
              />
            </div>

            <div>
              <label className="block text-gray-300 text-sm mb-1">Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full bg-black border border-gray-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-blue-400"
                placeholder="Enter your email"
              />
            </div>

            <div>
              <label className="block text-gray-300 text-sm mb-1">Message</label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                className="w-full bg-black border border-gray-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-blue-400 h-28 resize-none"
                placeholder="Type your message here..."
              ></textarea>
            </div>

            <div className="text-center">
              <button
                type="submit"
                className="bg-blue-600 hover:bg-blue-700 px-8 py-2 rounded-xl border border-gray-700 text-white font-semibold transition-all hover:scale-105"
              >
                Send Message
              </button>
            </div>
          </form>
        ) : (
          <div className="text-center mt-6">
            <h2 className="text-blue-400 text-xl font-semibold">Thank you!</h2>
            <p className="text-gray-400">Your message has been received. We'll get back to you soon. 💬</p>
          </div>
        )}
      </div>

      <p className="text-gray-500 text-sm mt-6">
        © 2025 HomeSecure — Building empathy through AI.
      </p>
    </div>
  );
}
