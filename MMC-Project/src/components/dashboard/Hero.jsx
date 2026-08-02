import React, { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

import hero1 from "../../assets/hero1.png";
import hero2 from "../../assets/hero2.png";
import hero3 from "../../assets/hero3.png";

const slides = [
  {
    image: hero1,
    title: "Hassle-Free Mobile Repairs & Modifications",
    description:
      "We come to you! Get dents fixed, paint touched up, or bodywork done at your location.",
  },
  {
    image: hero2,
    title: "Find Trusted & Skilled Technicians",
    description:
      "Get your car serviced by experienced mechanics and specialists, rated and reviewed by customers.",
  },
  {
    image: hero3,
    title: "Professional Chauffeur Services On-Demand",
    description:
      "Hire vetted chauffeurs for personal, business, or airport rides with flexible scheduling options.",
  },
];

const Hero = () => {
  const [current, setCurrent] = useState(0);

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length);
  };

  useEffect(() => {
    const interval = setInterval(() => {
      nextSlide();
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative w-full min-h-screen bg-[radial-gradient(circle_at_100%_100%,rgba(254,190,88,0.34)_0%,rgba(0,0,0,0.9)_35%,#000_50%)] overflow-hidden">
      <div className="max-w-[1800px] mx-auto px-6 md:px-12 lg:px-20 pt-28 pb-16 absolute inset-0 bg-[radial-gradient(circle_at_70%_50%,rgba(254,190,88,0.2)_0%,transparent_60%)]">
        <div className="grid lg:grid-cols-2 gap-10 items-center min-h-[85vh]">
          {/* LEFT CONTENT */}
          <div className="text-white z-10">
            <p className="mb-4 inline-block rounded-full border border-[#CEA46B]/30 bg-white/5 px-4 py-2 text-sm text-[#FAD293]">
              Premium Car Care At Your Doorstep
            </p>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight max-w-3xl">
              {slides[current].title}
            </h1>

            <p className="mt-6 max-w-2xl text-base sm:text-lg text-white/70 leading-8">
              {slides[current].description}
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <button className="rounded-xl bg-gradient-to-b from-[#FAD293] to-[#CEA46B] px-6 py-3 text-black font-semibold shadow-[0_8px_30px_rgba(250,210,147,0.25)] transition hover:scale-105">
                Get Quotes
              </button>

              <button className="rounded-xl border border-white/15 bg-white/5 px-6 py-3 text-white font-medium backdrop-blur-md transition hover:border-[#FAD293]/40 hover:text-[#FAD293]">
                Explore Services
              </button>
            </div>

            {/* indicators */}
            <div className="mt-10 flex items-center gap-3">
              {slides.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrent(index)}
                  className={`h-2.5 rounded-full transition-all duration-300 ${
                    current === index
                      ? "w-10 bg-[#FAD293]"
                      : "w-2.5 bg-white/30"
                  }`}
                />
              ))}
            </div>
          </div>

          {/* RIGHT IMAGE SLIDER */}
          <div className="relative flex items-center justify-center">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(250,210,147,0.15)_0%,_rgba(206,164,107,0.08)_30%,_transparent_70%)] blur-2xl"></div>

            <div className="relative w-full max-w-[780px] h-[620px]">
              <div className="grid grid-cols-3 gap-5 h-full">
                {slides.map((slide, index) => {
                  const isActive = index === current;

                  return (
                    <div
                      key={index}
                      className={`relative overflow-hidden rounded-sm bg-[#111] transition-all duration-700 ${
                        isActive
                          ? "scale-100 opacity-100"
                          : "scale-95 opacity-45"
                      }`}
                    >
                      <img
                        src={slide.image}
                        alt={slide.title}
                        className="h-full w-full object-cover"
                      />

                      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/35 to-transparent"></div>
                    </div>
                  );
                })}
              </div>

              {/* Prev Button */}
              <button
                onClick={prevSlide}
                className="absolute left-[-18px] top-1/2 -translate-y-1/2 rounded-full border border-white/10 bg-black/60 p-3 text-white backdrop-blur-md transition hover:border-[#FAD293]/40 hover:text-[#FAD293]"
              >
                <ChevronLeft size={22} />
              </button>

              {/* Next Button */}
              <button
                onClick={nextSlide}
                className="absolute right-[-18px] top-1/2 -translate-y-1/2 rounded-full border border-white/10 bg-black/60 p-3 text-white backdrop-blur-md transition hover:border-[#FAD293]/40 hover:text-[#FAD293]"
              >
                <ChevronRight size={22} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;