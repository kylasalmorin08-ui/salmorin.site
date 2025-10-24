// components/ui/Card.jsx

import React from "react";

const Card = ({ icon, title, description, onClick }) => {
  return (
    <div
      onClick={onClick}
      className="relative bg-gradient-to-br from-gray-900 via-gray-950 to-black border border-cyan-500/30 p-8 rounded-3xl 
                 shadow-[0_0_25px_rgba(34,211,238,0.3)] hover:shadow-[0_0_50px_rgba(236,72,153,0.6)]
                 transition-all duration-700 ease-out cursor-pointer group overflow-hidden
                 hover:-translate-y-2 hover:rotate-[1deg] hover:scale-[1.02]"
    >
      {/* Neon shine animation */}
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-cyan-300/10 to-transparent 
                      opacity-0 group-hover:opacity-100 blur-2xl transition-all duration-1000 
                      animate-[shine_4s_infinite]"></div>

      {/* Animated border pulse */}
      <div className="absolute inset-0 rounded-3xl border border-cyan-400/40 group-hover:border-pink-400/70 
                      transition-all duration-700 blur-[0.5px]"></div>

      {/* Icon section */}
      <div className="relative text-6xl mb-6 text-cyan-400 group-hover:text-pink-400 
                      transition-all duration-700 drop-shadow-[0_0_10px_rgba(34,211,238,0.6)]
                      group-hover:drop-shadow-[0_0_15px_rgba(236,72,153,0.7)] transform group-hover:scale-110">
        {icon}
      </div>

      {/* Title */}
      <h4 className="relative text-2xl font-extrabold mb-4 text-transparent bg-clip-text 
                     bg-gradient-to-r from-cyan-300 to-pink-400 tracking-wider uppercase
                     drop-shadow-[0_0_6px_rgba(34,211,238,0.6)]">
        {title}
      </h4>

      {/* Description */}
      <p className="relative text-gray-300 group-hover:text-gray-100 transition-all duration-500 
                    text-sm leading-relaxed font-light tracking-wide">
        {description}
      </p>

      {/* Glow pulse bottom bar */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-[3px] bg-gradient-to-r 
                      from-cyan-400 via-pink-400 to-cyan-400 rounded-full group-hover:w-3/4 
                      transition-all duration-700"></div>

      {/* 3D light reflection layer */}
      <div className="absolute -top-10 -left-10 w-[200px] h-[200px] bg-cyan-400/10 
                      rounded-full blur-3xl group-hover:bg-pink-400/10 transition-all duration-1000"></div>
    </div>
  );
};

export default Card;

