import React, { useState, useEffect } from "react";

const offers = [
  {
    title: "First Time Offer!",
    desc: "Get 10% Off On Your First Car Wrap",
    emoji: "🚀",
  },
  {
    title: "Flat ₹500 Off!",
    desc: "On All Car Services This Week",
    emoji: "🔥",
  },
  {
    title: "Premium Deal",
    desc: "Free Inspection On First Booking",
    emoji: "⭐",
  },
];

const OfferSlider = () => {
  const [current, setCurrent] = useState(0);

  // Auto slide
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % offers.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    
    <div className="relative z-[1] w-full flex justify-center ">
      <div className="relative w-full max-w-[1268px]   rounded-2xl overflow-hidden shadow-lg">

        {/* CARD */}
        <div className="bg-gradient-to-r from-[#f7d9a3] to-[#d6a45f] px-6 py-5 flex items-center justify-between transition-all duration-500">

          {/* LEFT */}
          <div>
            <h2 className="text-black font-bold text-2xl flex items-center gap-2">
              <span>{offers[current].emoji}</span>
              {offers[current].title}
            </h2>
            <p className="text-black/80 text-large mt-1">
              {offers[current].desc}
            </p>
          </div>

          {/* BUTTON */}
          <button className="bg-black text-white px-5 py-2 rounded-lg font-semibold shadow hover:scale-105 transition">
            Claim
          </button>
        </div>

        {/* DOTS */}
        <div className="flex justify-center gap-2 mt-3 mb-3">
          {offers.map((_, index) => (
            <span
              key={index}
              onClick={() => setCurrent(index)}
              className={`h-2 w-2 rounded-full cursor-pointer transition ${
                current === index
                  ? "bg-[#e5bb73] scale-110"
                  : "bg-white/40"
              }`}
            ></span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default OfferSlider;