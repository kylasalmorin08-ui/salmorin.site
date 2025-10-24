// src/pages/user/Order.jsx (Velura Motors - Luxury Auto Order Page 💖🚗)
import React, { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import PrimaryButton from "../../components/ui/PrimaryButton";

const AVAILABLE_CARS = [
  "Velura Blossom GT",
  "Porsche Taycan Rose Edition",
  "Audi R8 Luxe Femme",
  "Tesla Model S Radiant",
  "Mercedes-Benz A-Class Pinkline",
];

const OrderPage = () => {
  const [searchParams] = useSearchParams();
  const modelFromUrl = searchParams.get("model");

  const [formData, setFormData] = useState({
    carModel: modelFromUrl || "",
    fullName: "",
    email: "",
    phone: "",
    address: "",
    paymentMethod: "cash",
  });

  useEffect(() => {
    if (modelFromUrl) {
      setFormData((prev) => ({ ...prev, carModel: modelFromUrl }));
    }
  }, [modelFromUrl]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(
      `✨ Thank you ${formData.fullName}! Your order for ${formData.carModel || "a Velura car"} is confirmed. Our concierge will contact you soon. 💖`
    );
    setFormData({
      carModel: "",
      fullName: "",
      email: "",
      phone: "",
      address: "",
      paymentMethod: "cash",
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-[#1a0f12] to-[#2b1a20] py-16 px-6 lg:px-20 xl:px-32 text-white relative overflow-hidden">
      {/* Soft rose gold glow background */}
      <div className="absolute inset-0 bg-gradient-to-tr from-rose-400/10 via-transparent to-pink-300/10 blur-3xl opacity-70 pointer-events-none animate-pulse"></div>

      {/* Floating sparkles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-10 left-10 w-2 h-2 bg-pink-400 rounded-full animate-ping"></div>
        <div className="absolute top-1/2 right-20 w-3 h-3 bg-rose-300 rounded-full animate-pulse"></div>
        <div className="absolute bottom-20 left-1/3 w-2 h-2 bg-pink-500 rounded-full animate-bounce"></div>
      </div>

      {/* Title Section */}
      <div className="text-center mb-12 animate-fadeIn">
        <h1 className="text-5xl font-extrabold mb-3 bg-gradient-to-r from-rose-300 via-pink-400 to-pink-500 bg-clip-text text-transparent drop-shadow-[0_0_25px_rgba(244,114,182,0.4)]">
          Velura Motors
        </h1>
        <p className="text-gray-300 text-lg italic tracking-wide">
          Where luxury meets elegance — order your dream car today.
        </p>
      </div>

      {/* Form Card */}
      <div className="max-w-3xl mx-auto bg-gradient-to-b from-[#1a1113]/80 via-[#26171b]/80 to-black/90 p-10 md:p-14 rounded-3xl border border-rose-500/30 shadow-[0_0_50px_-10px_rgba(244,114,182,0.5)] backdrop-blur-xl transform hover:scale-[1.02] transition-all duration-500 hover:shadow-[0_0_60px_-10px_rgba(244,114,182,0.6)]">
        <form onSubmit={handleSubmit} className="space-y-8">

          {/* Car Model Selection */}
          <div className="transition-transform hover:translate-x-1 duration-300">
            <label
              htmlFor="carModel"
              className="block text-lg font-semibold text-pink-300 mb-2"
            >
              Select Car Model
            </label>
            <select
              id="carModel"
              name="carModel"
              value={formData.carModel}
              onChange={handleChange}
              required
              className="w-full p-3 rounded-xl bg-black/60 border border-pink-500/40 text-white focus:ring-2 focus:ring-pink-400 focus:border-pink-400 transition-all duration-300"
            >
              <option value="" disabled>
                -- Choose Your Velura Car --
              </option>
              {AVAILABLE_CARS.map((car) => (
                <option key={car} value={car} className="bg-black text-white">
                  {car}
                </option>
              ))}
            </select>
            {modelFromUrl && (
              <p className="text-sm text-pink-400 mt-2 italic animate-pulse">
                Model pre-selected from the listing page 💫
              </p>
            )}
          </div>

          <h2 className="text-2xl font-bold text-pink-300 pt-6 border-t border-pink-500/40">
            Your Details
          </h2>

          {/* Full Name */}
          <div className="transition-all hover:translate-x-1 duration-300">
            <label
              htmlFor="fullName"
              className="block text-lg font-semibold text-pink-300 mb-2"
            >
              Full Name
            </label>
            <input
              type="text"
              id="fullName"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              required
              placeholder="Enter your full name"
              className="w-full p-3 rounded-xl bg-black/60 border border-pink-500/40 text-white focus:ring-2 focus:ring-pink-400 focus:border-pink-400"
            />
          </div>

          {/* Email & Phone */}
          <div className="grid md:grid-cols-2 gap-6">
            <div className="transition-all hover:translate-x-1 duration-300">
              <label
                htmlFor="email"
                className="block text-lg font-semibold text-pink-300 mb-2"
              >
                Email Address
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder="you@example.com"
                className="w-full p-3 rounded-xl bg-black/60 border border-pink-500/40 text-white focus:ring-2 focus:ring-pink-400 focus:border-pink-400"
              />
            </div>

            <div className="transition-all hover:translate-x-1 duration-300">
              <label
                htmlFor="phone"
                className="block text-lg font-semibold text-pink-300 mb-2"
              >
                Phone Number
              </label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                required
                placeholder="+63 900 000 0000"
                className="w-full p-3 rounded-xl bg-black/60 border border-pink-500/40 text-white focus:ring-2 focus:ring-pink-400 focus:border-pink-400"
              />
            </div>
          </div>

          {/* Address */}
          <div className="transition-all hover:translate-x-1 duration-300">
            <label
              htmlFor="address"
              className="block text-lg font-semibold text-pink-300 mb-2"
            >
              Delivery Address
            </label>
            <textarea
              id="address"
              name="address"
              rows="3"
              value={formData.address}
              onChange={handleChange}
              required
              placeholder="Street, City, Province"
              className="w-full p-3 rounded-xl bg-black/60 border border-pink-500/40 text-white focus:ring-2 focus:ring-pink-400 focus:border-pink-400"
            ></textarea>
          </div>

          {/* Payment Method */}
          <div className="transition-all hover:translate-x-1 duration-300">
            <span className="block text-lg font-semibold text-pink-300 mb-2">
              Payment Method
            </span>
            <div className="flex space-x-6 mt-2">
              <label className="flex items-center space-x-2 cursor-pointer">
                <input
                  type="radio"
                  name="paymentMethod"
                  value="cash"
                  checked={formData.paymentMethod === "cash"}
                  onChange={handleChange}
                  className="h-5 w-5 text-pink-400 border-pink-400 focus:ring-pink-400 accent-pink-400"
                />
                <span className="text-gray-300">Cash on Delivery</span>
              </label>

              <label className="flex items-center space-x-2 cursor-pointer">
                <input
                  type="radio"
                  name="paymentMethod"
                  value="card"
                  checked={formData.paymentMethod === "card"}
                  onChange={handleChange}
                  className="h-5 w-5 text-pink-400 border-pink-400 focus:ring-pink-400 accent-pink-400"
                />
                <span className="text-gray-300">Credit / Debit Card</span>
              </label>
            </div>
          </div>

          {/* Submit */}
          <div className="pt-8 text-center">
            <div className="inline-block transform hover:scale-105 transition-transform duration-300">
              <PrimaryButton
                text="💖 Confirm Order"
                type="submit"
                className="bg-gradient-to-r from-pink-400 to-rose-500 hover:from-pink-300 hover:to-rose-400 text-black font-bold shadow-[0_0_25px_rgba(244,114,182,0.7)]"
              />
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default OrderPage;
