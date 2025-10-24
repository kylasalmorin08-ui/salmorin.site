import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../../App.css";
import Navbar from "../../components/ui/navbar";
import PrimaryButton from "../../components/ui/PrimaryButton";
import Card from "../../components/ui/card";

const LandingPage = () => {
  const navigate = useNavigate();
  const [scrollIntensity, setScrollIntensity] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  const handleExplore = () => navigate("/listing");
  const handleOrder = () => navigate("/order");

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const intensity = Math.min(scrollY / 600, 1);
      setScrollIntensity(intensity);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const features = [
    {
      icon: "🏎️",
      title: "Supercar Precision",
      description:
        "Each model engineered for aerodynamics and acceleration — delivering pure racing DNA on every drive.",
    },
    {
      icon: "⚙️",
      title: "Smart Performance",
      description:
        "AI-assisted driving, predictive maintenance, and hybrid optimization built for the modern road.",
    },
    {
      icon: "💎",
      title: "Luxury Redefined",
      description:
        "Crafted interiors with Italian leather, gold accents, and immersive digital dashboards.",
    },
  ];

  return (
    <>
      <Navbar handleOrder={handleOrder} />

      {/* 🚘 HERO SECTION - Moving Road & Engine Glow */}
      <section
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="relative w-full min-h-screen flex flex-col md:flex-row items-center justify-center px-6 py-20 lg:px-20 xl:px-32 text-white text-center md:text-left overflow-hidden"
        style={{
          backgroundImage: `
            linear-gradient(to bottom, rgba(0,0,0,0.8), rgba(15,15,15,0.95)),
            url('https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=1600&q=80')
          `,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundAttachment: "fixed",
        }}
      >
        {/* 🌀 Motion Blur Road Lines */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(5)].map((_, i) => (
            <div
              key={i}
              className={`absolute h-[2px] w-full bg-gradient-to-r from-red-600 via-yellow-400 to-transparent opacity-20 animate-roadSpeed`}
              style={{
                top: `${20 * i + 10}%`,
                animationDelay: `${i * 1.2}s`,
              }}
            ></div>
          ))}
        </div>

        {/* 🔥 Glowing Aura */}
        <div
          className={`absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,0,0,0.15)_0%,transparent_70%)] ${
            isHovered ? "animate-enginePulseFast" : "animate-enginePulse"
          }`}
          style={{ opacity: 0.2 + scrollIntensity * 0.5 }}
        ></div>

        {/* ✨ Floating Sparks */}
        {[...Array(25)].map((_, i) => (
          <span
            key={i}
            className="absolute w-1 h-1 bg-red-500 rounded-full opacity-60 animate-spark"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${2 + Math.random() * 4}s`,
            }}
          ></span>
        ))}

        {/* 🏁 HERO TEXT */}
        <div className="w-full md:w-3/4 lg:w-2/3 z-10 space-y-6 animate-fadeInUp">
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-extrabold bg-gradient-to-r from-red-500 to-yellow-400 bg-clip-text text-transparent drop-shadow-[0_0_20px_rgba(255,50,50,0.8)]">
            AstraDrive Motors 🚗
          </h2>
          <p className="text-gray-300 text-base md:text-lg max-w-2xl mx-auto md:mx-0 leading-relaxed">
            Discover the perfect fusion of power, luxury, and innovation.  
            Designed for those who demand more than just a drive — a legacy.
          </p>
          <div className="mt-6">
            <PrimaryButton text="Explore Models →" onClick={handleExplore} />
          </div>
        </div>
      </section>

      {/* 🌟 FEATURES */}
      <section className="relative w-full py-24 bg-gradient-to-b from-black via-[#0A0A0A] to-[#1a1200] text-white overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,0,0,0.07),transparent_70%)] animate-goldPulse"></div>

        <div className="w-full px-6 md:px-12 lg:px-20 xl:px-32 py-4 relative z-10">
          <div className="text-center mb-16 animate-fadeIn">
            <h3 className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-red-500 to-yellow-400 bg-clip-text text-transparent drop-shadow-md">
              Why Choose AstraDrive
            </h3>
            <p className="text-gray-400 text-base md:text-lg">
              Speed, intelligence, and luxury — experience the power of tomorrow, today.
            </p>
          </div>

          <div className="grid w-full md:grid-cols-2 lg:grid-cols-3 gap-10">
            {features.map((feature, index) => (
              <div key={index} className="transform hover:-translate-y-3 transition-transform duration-300">
                <Card
                  icon={feature.icon}
                  title={feature.title}
                  description={feature.description}
                  onClick={handleExplore}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 🏎️ CTA SECTION */}
      <section className="relative w-full min-h-screen bg-gradient-to-b from-[#0A0A0A] to-black text-white flex flex-col justify-center items-center text-center px-6 md:px-12 overflow-hidden">
        <div className="max-w-3xl z-10 animate-fadeInUp">
          <h3 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-6 bg-gradient-to-r from-red-500 to-yellow-400 bg-clip-text text-transparent drop-shadow-xl">
            Ignite Your Drive
          </h3>
          <p className="mb-10 text-base md:text-lg text-yellow-200">
            From concept to creation — AstraDrive turns your journey into art.  
            It’s not just a car. It’s adrenaline in motion.
          </p>
          <PrimaryButton text="Book a Test Drive" onClick={handleOrder} type="secondary" />
        </div>

        <div className="absolute inset-0 bg-[linear-gradient(120deg,rgba(255,0,0,0.08)_0%,transparent_50%,rgba(255,215,0,0.08)_100%)] bg-[length:400%_400%] animate-shimmer"></div>
      </section>

      {/* 🚘 FOOTER */}
      <footer className="w-full bg-black text-gray-400 text-center py-8 border-t border-red-600/40 backdrop-blur-md">
        <p className="text-sm tracking-wide">
          © 2025 AstraDrive Motors — Drive the Legend.
        </p>
      </footer>
    </>
  );
};

export default LandingPage;
