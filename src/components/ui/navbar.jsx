// src/components/ui/Navbar.jsx
import React, { useState } from "react";
import PrimaryButton from "./PrimaryButton";

const Navbar = ({ handleOrder }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <nav
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="relative w-full flex justify-between items-center px-6 py-4 lg:px-20 xl:px-32 
                 bg-gradient-to-r from-[#1a0b1f] via-[#2a0f3a] to-[#0b0013] 
                 shadow-[0_0_30px_rgba(255,192,203,0.15)] sticky top-0 z-50 
                 border-b border-pink-400/30 backdrop-blur-xl overflow-hidden transition-all duration-700"
    >
      {/* ✨ Soft Gradient Light Aura */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className={`absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,182,193,0.08),transparent_70%)] 
                      ${isHovered ? "animate-pulseGlowFast" : "animate-pulseGlow"}`}
        ></div>

        {/* Floating Sparkles */}
        <div className="absolute inset-0 overflow-hidden">
          {[...Array(10)].map((_, i) => (
            <div
              key={i}
              className={`absolute w-[2px] h-[2px] bg-pink-300 rounded-full opacity-70 animate-twinkle`}
              style={{
                top: `${Math.random() * 100}%`,
                left: `${Math.random() * 100}%`,
                animationDelay: `${i * 0.5}s`,
              }}
            ></div>
          ))}
        </div>
      </div>

      {/* 🌸 Logo */}
      <h1
        className={`text-3xl font-extrabold bg-gradient-to-r from-pink-300 via-purple-400 to-fuchsia-500 bg-clip-text text-transparent 
                    tracking-widest drop-shadow-[0_0_10px_rgba(255,182,193,0.6)] 
                    hover:scale-110 transition-transform duration-500 relative z-10 
                    ${isHovered ? "animate-glowPulseFast" : "animate-glowPulse"}`}
      >
        Velvette Motors ✨
      </h1>

      {/* 🚘 Navigation Links */}
      <div className="hidden md:flex space-x-8 relative z-10">
        {["Models", "Showroom", "Services", "Contact"].map((item, index) => (
          <a
            key={index}
            href={`#${item.toLowerCase()}`}
            className="relative text-pink-100 font-medium tracking-wide hover:text-pink-300 
                       transition duration-300 after:content-[''] after:absolute after:w-0 after:h-[2px] 
                       after:bg-pink-400 after:left-0 after:-bottom-1 hover:after:w-full after:transition-all 
                       after:duration-300 hover:drop-shadow-[0_0_10px_rgba(255,182,193,0.7)] hover:animate-glitterText"
          >
            {item}
          </a>
        ))}
      </div>

      {/* 💎 Gradient Glowing Button */}
      <div className="relative group z-10">
        <div className="absolute inset-0 bg-gradient-to-r from-pink-400 to-fuchsia-600 rounded-full blur-lg opacity-0 group-hover:opacity-100 transition duration-500 animate-softPulse"></div>
        <PrimaryButton
          text="Book a Test Drive"
          onClick={handleOrder}
          className="bg-gradient-to-r from-pink-500 via-purple-500 to-fuchsia-600 text-white font-bold px-5 py-2 rounded-full shadow-[0_0_20px_rgba(255,105,180,0.6)] hover:shadow-[0_0_30px_rgba(255,182,193,0.8)] hover:scale-105 transition-all"
        />
      </div>
    </nav>
  );
};

export default Navbar;
