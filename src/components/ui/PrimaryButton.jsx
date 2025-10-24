// components/ui/PrimaryButton.jsx
import React from "react";

const PrimaryButton = ({ text, onClick, type = "primary" }) => {
  const baseClasses =
    "relative font-bold text-lg px-8 py-3 rounded-xl uppercase tracking-widest transition-all duration-500 transform hover:scale-110 focus:outline-none overflow-hidden";

  let buttonClasses = "";

  switch (type) {
    case "secondary":
      // Matte steel style
      buttonClasses =
        "bg-gradient-to-br from-gray-900 via-gray-800 to-gray-700 text-blue-300 border border-blue-600 hover:from-blue-700 hover:to-blue-500 shadow-[0_0_15px_rgba(59,130,246,0.3)] hover:shadow-[0_0_25px_rgba(59,130,246,0.6)]";
      break;

    case "outline":
      // Transparent glass button with blue glow
      buttonClasses =
        "bg-transparent text-blue-400 border border-blue-500 hover:bg-blue-600 hover:text-black hover:shadow-[0_0_20px_rgba(59,130,246,0.8)] transition-all duration-500";
      break;

    case "primary":
    default:
      // Futuristic electric blue gradient
      buttonClasses =
        "bg-gradient-to-r from-blue-900 via-cyan-700 to-blue-500 text-white shadow-[0_0_20px_rgba(59,130,246,0.4)] hover:from-cyan-500 hover:to-blue-400 hover:text-black hover:shadow-[0_0_35px_rgba(59,130,246,0.7)]";
      break;
  }

  return (
    <button
      onClick={onClick}
      className={`${baseClasses} ${buttonClasses}`}
    >
      {/* ⚡ Speed Trail Effect */}
      <span className="absolute inset-0 bg-[linear-gradient(90deg,transparent,rgba(96,165,250,0.4),transparent)] opacity-0 hover:opacity-100 blur-md animate-[trail_2s_infinite]"></span>

      {/* Metallic shine overlay */}
      <span className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.15),transparent_60%)] mix-blend-overlay opacity-0 hover:opacity-100 transition-opacity duration-500"></span>

      {/* Button text */}
      <span className="relative z-10">{text}</span>

      {/* Neon underglow line */}
      <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-[3px] bg-gradient-to-r from-cyan-300 via-blue-400 to-cyan-500 rounded-full group-hover:w-3/4 transition-all duration-700"></span>
    </button>
  );
};

export default PrimaryButton;
