import React from "react";
// A modern, responsive Footer component.
export default function Footer() {
  return (
    <footer className="w-full bg-gradient-to-r from-[#207b2b] to-[#2e8b57] text-white px-4 py-6 md:px-10 md:py-5 font-semibold text-base md:text-lg flex flex-col md:flex-row items-center md:justify-between gap-4 md:gap-0">
      {/* Left: Logo + App Name */}
      <div className="flex items-center gap-2">
          <span className="text-2xl" aria-label="leaf" role="img">🌿</span>
          <span className="text-2xl font-bold text-white tracking-wide">
            Carbon Agents AI
          </span>
        </div>
      
      {/* Center: Tagline */}
      <div className="text-green-100 text-sm md:text-base text-center md:text-left opacity-90">
         Real-time carbon tracking for a greener tomorrow.
      </div>
      
      {/* Right: Links */}
      <div className="flex flex-col md:flex-row items-center gap-2 md:gap-7 text-base">
        <a href="#quicklinks" className="hover:underline hover:text-green-200 transition">Quick Links</a>
        <a href="#contact" className="hover:underline hover:text-green-200 transition">Contact Us</a>
      </div>
    </footer>
  );
}