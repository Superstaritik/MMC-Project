import React from "react";
import { Star, MapPinned, Clock3, Smartphone } from "lucide-react";
import Logo from "../../assets/logo-MMC.png";
import { Link, useNavigate } from "react-router-dom";



const packages = [
  {
    title: "Motor market connect",
    rating: "4.8",
    reviews: "2.3K Reviews",
    radius: "1.2 Miles",
    time: "2–3 hours",
    type: "Mobile",
    price: "£180.00",
    tag: "Best value",
  },
  {
    title: "Premium Car Care",
    rating: "4.7",
    reviews: "1.8K Reviews",
    radius: "2.0 Miles",
    time: "3–4 hours",
    type: "Doorstep",
    price: "£220.00",
    tag: "Popular",
  },
  {
    title: "Express Vehicle Service",
    rating: "4.9",
    reviews: "3.1K Reviews",
    radius: "1.5 Miles",
    time: "1–2 hours",
    type: "Mobile",
    price: "£160.00",
    tag: "Top Rated",
  },
];

const PopularPackages = () => {
   const navigate = useNavigate();
  return (
    <section className="bg-[#0b0f19] py-20 px-4 text-white">
      <div className="max-w-7xl mx-auto">
        
        {/* Heading */}
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-5xl font-bold">
            Popular / Trending <span className="text-[#FAD293]">Packages</span>
          </h2>
        </div>

        {/* GRID */}
        <div className="grid md:grid-cols-3 gap-8">
          {packages.map((pkg, index) => (
            <div
              key={index}
              className="relative rounded-3xl border-2 border-white/40 
              bg-[radial-gradient(circle_at_center,_rgba(254,190,88,0.15)_0%,_#000_80%)] 
              p-6 shadow-lg"
            >
              {/* Tag */}
              <div className="absolute right-4 top-0 -translate-y-1/2 
              bg-gradient-to-b from-[#FAD293] to-[#CEA46B] 
              text-black px-4 py-1 rounded-md text-sm font-semibold">
                {pkg.tag}
              </div>

              {/* Header */}
              <div className="flex gap-4 items-center">
                <div className="h-16 w-16 rounded-xl bg-black overflow-hidden flex items-center justify-center">
                  <img src={Logo} alt="logo" className="object-contain h-full w-full" />
                </div>

                <div>
                  <h3 className="text-lg font-semibold">{pkg.title}</h3>

                  <div className="flex items-center gap-2 mt-2">
                    <div className="flex items-center gap-1 bg-black px-2 py-1 rounded-md">
                      <Star size={14} className="fill-[#FEBE58] text-[#FEBE58]" />
                      <span className="text-sm font-bold">{pkg.rating}</span>
                    </div>
                    <span className="text-xs text-white/60">
                      ({pkg.reviews})
                    </span>
                  </div>
                </div>
              </div>

              {/* Details */}
              <div className="mt-6 space-y-3 text-sm">
                <div className="flex justify-between items-center">
                  <span className="text-white/70">Service radius</span>
                  <div className="flex items-center gap-2 text-[#FAD293]">
                    <MapPinned size={18} />
                    {pkg.radius}
                  </div>
                </div>

                <div className="flex justify-between items-center">
                  <span className="text-white/70">Estimated time</span>
                  <div className="flex items-center gap-2 text-[#FAD293]">
                    <Clock3 size={18} />
                    {pkg.time}
                  </div>
                </div>

                <div className="flex justify-between items-center">
                  <span className="text-white/70">Service type</span>
                  <div className="flex items-center gap-2 text-[#FAD293]">
                    <Smartphone size={18} />
                    {pkg.type}
                  </div>
                </div>
              </div>

              {/* Bottom */}
              <div className="mt-6 flex items-center justify-between">
                <p className="text-2xl font-bold text-[#FAD293]">
                  {pkg.price}
                </p>



<button
  onClick={() => navigate("/book-valet", { state: { package: pkg } })}
  className="px-4 py-2 rounded-xl bg-gradient-to-b from-[#FAD293] to-[#CEA46B]"
>
  Book Now
</button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default PopularPackages;