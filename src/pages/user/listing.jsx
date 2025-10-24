// src/pages/user/listing.jsx — Rose Gold Elegance Theme
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import PrimaryButton from "../../components/ui/PrimaryButton";

const carFeatures = [
  {
    model: "Mini Cooper Convertible",
    image:
      "https://images.pexels.com/photos/3822845/pexels-photo-3822845.jpeg?auto=compress&cs=tinysrgb&w=800",
    description:
      "Charming and stylish, the Mini Cooper Convertible is made for city drives under the sun.",
    price: "$34,000",
  },
  {
    model: "Tesla Model Y Rose Edition",
    image:
      "https://images.pexels.com/photos/799443/pexels-photo-799443.jpeg?auto=compress&cs=tinysrgb&w=800",
    description:
      "A stunning blend of technology and elegance — silent, powerful, and beautifully pink.",
    price: "$62,000",
  },
  {
    model: "Mercedes-Benz CLA Coupe",
    image:
      "https://images.pexels.com/photos/210019/pexels-photo-210019.jpeg?auto=compress&cs=tinysrgb&w=800",
    description:
      "A luxury coupe that merges grace and precision in every curve.",
    price: "$48,000",
  },
  {
    model: "BMW Z4 Roadster",
    image:
      "https://images.pexels.com/photos/244206/pexels-photo-244206.jpeg?auto=compress&cs=tinysrgb&w=800",
    description:
      "A perfect balance of sportiness and style — designed for open-top adventures.",
    price: "$60,000",
  },
  {
    model: "Lexus LC 500 Pink Edition",
    image:
      "https://images.pexels.com/photos/210019/pexels-photo-210019.jpeg?auto=compress&cs=tinysrgb&w=800",
    description:
      "Luxury redefined in every detail — the LC 500 shines with confidence and power.",
    price: "$98,000",
  },
  {
    model: "Porsche Taycan Blossom",
    image:
      "https://images.pexels.com/photos/337909/pexels-photo-337909.jpeg?auto=compress&cs=tinysrgb&w=800",
    description:
      "An electric masterpiece — bold performance meets timeless beauty.",
    price: "$120,000",
  },
];

// 🌸 Car Card Component
const CarListingCard = ({ car, onOrderClick }) => (
  <div className="group relative bg-gradient-to-br from-[#1a001a] via-[#2b0a2b] to-[#3b0a3b] rounded-3xl border border-pink-500/30 shadow-[0_0_25px_rgba(255,192,203,0.2)] overflow-hidden transform hover:-translate-y-3 hover:shadow-[0_0_45px_rgba(255,192,203,0.5)] transition-all duration-500 animate-float">
    {/* Image */}
    <div className="overflow-hidden relative">
      <img
        src={car.image}
        alt={car.model}
        className="w-full h-56 object-cover transform group-hover:scale-110 transition-transform duration-700 opacity-90 group-hover:opacity-100"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#1a001a]/90 via-transparent to-transparent"></div>
    </div>

    {/* Card Content */}
    <div className="p-6 text-white relative z-10">
      <h3 className="text-2xl font-extrabold mb-2 tracking-wide bg-gradient-to-r from-pink-300 to-rose-400 bg-clip-text text-transparent drop-shadow-[0_0_10px_#ffb6c1]">
        {car.model}
      </h3>
      <p className="text-pink-100 leading-relaxed mb-5">{car.description}</p>

      <div className="flex justify-between items-center pt-4 border-t border-pink-500/30">
        <span className="text-2xl font-semibold bg-gradient-to-r from-rose-300 to-pink-400 bg-clip-text text-transparent">
          {car.price}
        </span>
        <PrimaryButton
          label="Reserve Now"
          onClick={() => onOrderClick(car.model)}
          type="primary"
        />
      </div>
    </div>

    {/* Hover Glow */}
    <div className="absolute inset-0 bg-gradient-to-b from-transparent via-pink-400/10 to-black opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

    {/* Sparkle Overlay */}
    {[...Array(10)].map((_, i) => (
      <span
        key={i}
        className="absolute w-1 h-1 bg-pink-300 rounded-full opacity-80 animate-sparkle"
        style={{
          top: `${Math.random() * 100}%`,
          left: `${Math.random() * 100}%`,
          animationDelay: `${Math.random() * 3}s`,
        }}
      ></span>
    ))}
  </div>
);

// 🌸 Main Listing Page
const ListingPage = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const carsPerPage = 3;
  const navigate = useNavigate();

  const handleOrder = (model) => navigate(`/order?model=${encodeURIComponent(model)}`);

  const filteredCars = carFeatures.filter((car) =>
    car.model.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const indexOfLastCar = currentPage * carsPerPage;
  const indexOfFirstCar = indexOfLastCar - carsPerPage;
  const currentCars = filteredCars.slice(indexOfFirstCar, indexOfLastCar);
  const totalPages = Math.ceil(filteredCars.length / carsPerPage);

  const paginate = (pageNumber) => setCurrentPage(pageNumber);

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#120012] via-[#1a001a] to-[#2b0a2b] py-16 px-6 lg:px-20 xl:px-32 text-white overflow-hidden relative">
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,182,193,0.15),transparent_70%)] animate-pulse-slow"></div>

      {/* Title */}
      <div className="text-center mb-16 animate-fadeIn relative z-10">
        <h1 className="text-5xl font-extrabold mb-4 bg-gradient-to-r from-rose-300 via-pink-400 to-rose-500 bg-clip-text text-transparent tracking-wide animate-shimmer">
          Dream Cars for You 💖
        </h1>
        <p className="text-pink-100 text-lg">
          Discover elegance, speed, and power — all tailored for your lifestyle.
        </p>
      </div>

      {/* Search Bar */}
      <div className="max-w-xl mx-auto mb-12 relative z-10">
        <div className="relative">
          <input
            type="text"
            placeholder="🔍 Search by Model (e.g., Tesla, Mini)"
            className="w-full p-4 pl-6 bg-[#2a002a]/80 border border-pink-400/40 rounded-xl focus:ring-4 focus:ring-pink-400/40 focus:border-pink-400 text-lg text-white placeholder-pink-200 transition-all shadow-inner backdrop-blur-md"
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setCurrentPage(1);
            }}
          />
          {searchTerm && (
            <button
              onClick={() => setSearchTerm("")}
              className="absolute right-4 top-4 text-pink-300 hover:text-pink-400 transition"
            >
              ✖
            </button>
          )}
        </div>
      </div>

      {/* Car Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10 animate-fadeInUp relative z-10">
        {currentCars.length > 0 ? (
          currentCars.map((car, index) => (
            <CarListingCard key={index} car={car} onOrderClick={handleOrder} />
          ))
        ) : (
          <p className="col-span-full text-center text-xl text-pink-300">
            No cars found matching “{searchTerm}”.
          </p>
        )}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex justify-center mt-14 space-x-3 relative z-10">
          {[...Array(totalPages).keys()].map((number) => (
            <button
              key={number + 1}
              onClick={() => paginate(number + 1)}
              className={`px-5 py-2 rounded-full text-lg font-semibold transition-all duration-300 ${
                currentPage === number + 1
                  ? "bg-gradient-to-r from-pink-400 to-rose-500 text-white shadow-[0_0_10px_rgba(255,182,193,0.6)]"
                  : "border border-pink-400 text-pink-300 hover:bg-pink-500/10"
              }`}
            >
              {number + 1}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default ListingPage;
