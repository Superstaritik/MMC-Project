import React from "react";
import { ShieldCheck, Clock, Wrench, MapPin } from "lucide-react";

const features = [
  {
    title: "Trusted Professionals",
    desc: "All mechanics and technicians are verified, experienced, and customer-rated.",
    icon: ShieldCheck,
  },
  {
    title: "Doorstep Services",
    desc: "Get your car serviced at your home, office, or any location you prefer.",
    icon: MapPin,
  },
  {
    title: "Quick & Hassle-Free",
    desc: "No waiting in queues. Book services instantly and save your time.",
    icon: Clock,
  },
  {
    title: "All-in-One Car Solutions",
    desc: "From repairs to valet and chauffeur services, everything in one place.",
    icon: Wrench,
  },
];

const WhyUseMMC = () => {
  return (
    <section className="relative py-20 px-6 md:px-16 bg-[#0b0f19] text-white overflow-hidden">

      {/* Background Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_50%,rgba(254,190,88,0.2)_0%,transparent_60%)]"></div>

      <div className="relative max-w-6xl mx-auto text-center">
        
        {/* Heading */}
        <h2 className="text-3xl md:text-5xl font-bold mb-4">
          Why Choose <span className="text-[#FAD293]">MMC?</span>
        </h2>

        <p className="text-white/60 max-w-2xl mx-auto mb-12">
          Experience premium car services with convenience, trust, and speed — all in one platform.
        </p>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={index}
                className="group rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-md hover:border-[#FAD293]/40 transition"
              >
                <div className="flex justify-center mb-4">
                  <div className="h-14 w-14 flex items-center justify-center rounded-xl bg-gradient-to-b from-[#FAD293] to-[#CEA46B] shadow-md">
                    <Icon size={26} className="text-black" />
                  </div>
                </div>

                <h3 className="text-lg font-semibold mb-2 group-hover:text-[#FAD293] transition">
                  {item.title}
                </h3>

                <p className="text-sm text-white/60 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhyUseMMC;