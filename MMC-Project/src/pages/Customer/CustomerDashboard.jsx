import React from "react";
import CustomerNavbar from "./CustomerNavbar";
import OfferSlider from "../../components/OfferSlider";
import CustomerCategory from "./CustomerCategory";
import ServiceCategories from "../../components/dashboard/ServiceCategories";
import Footer from "../../components/dashboard/Footer";
import CustomerSidebar from "../../pages/Customer/CustomerSidebar";

const CustomerDashboard = () => {
  return (
    <div className="bg-[#05070b] text-white min-h-screen">
      <CustomerNavbar />
        <CustomerSidebar />

      <div className="pt-[110px] bg-[radial-gradient(circle_at_100%_100%,rgba(254,190,88,0.20)_0%,rgba(0,0,0,0.95)_35%,#05070b_100%)]">
        <OfferSlider />
      </div>

      <div className="">
        <ServiceCategories />
      </div>

      <CustomerCategory />

      {/* SMART REPAIR SERVICES */}
      <section className="w-full py-20 px-4 sm:px-6 lg:px-10 bg-[radial-gradient(circle_at_top_left,rgba(229,187,115,0.22),transparent_35%),radial-gradient(circle_at_bottom_right,rgba(229,187,115,0.14),transparent_30%)]">
        <div className="max-w-[1400px] mx-auto">
          <div className="text-center mb-14">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white">
              Our <span className="text-[#e5bb73]">Smart Repair</span> Services
            </h1>
            <p className="mt-4 text-white/65 text-sm sm:text-base max-w-2xl mx-auto">
              Professional repair solutions designed to restore your vehicle’s
              appearance, performance, and finish with premium care.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            {/* LEFT CONTENT */}
            <div className="rounded-[28px] border border-white/10 bg-[#0b0f17] p-6 sm:p-8 shadow-[0_20px_60px_rgba(0,0,0,0.35)]">
              <div className="inline-flex items-center rounded-full border border-[#e5bb73]/30 bg-[#e5bb73]/10 px-4 py-2 text-sm text-[#e5bb73]">
                Premium MMC Service
              </div>

              <h2 className="mt-6 text-2xl sm:text-3xl font-bold text-white">
                Alloy Refurbishment
              </h2>

              <p className="mt-4 text-white/70 leading-7 text-sm sm:text-base">
                Restore your wheels to their original shine and finish. Say
                goodbye to scuffs, corrosion, and curb damage with our expert
                alloy refurbishment service.
              </p>

              <div className="mt-8 space-y-3">
                <div className="flex items-start gap-3">
                  <span className="mt-1 h-2.5 w-2.5 rounded-full bg-[#e5bb73]" />
                  <p className="text-white/70">Remove scratches and curb marks</p>
                </div>

                <div className="flex items-start gap-3">
                  <span className="mt-1 h-2.5 w-2.5 rounded-full bg-[#e5bb73]" />
                  <p className="text-white/70">Professional repaint and finish</p>
                </div>

                <div className="flex items-start gap-3">
                  <span className="mt-1 h-2.5 w-2.5 rounded-full bg-[#e5bb73]" />
                  <p className="text-white/70">Improves look and resale value</p>
                </div>
              </div>

              <button className="mt-8 rounded-xl bg-[#e5bb73] px-6 py-3 font-semibold text-black transition hover:opacity-90 shadow-[0_10px_30px_rgba(229,187,115,0.25)]">
                Book This Service
              </button>
            </div>

            {/* RIGHT IMAGE */}
            <div className="relative group overflow-hidden rounded-[28px] border border-white/10">
              <img
                src="https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&w=1200&q=80"
                alt="Alloy Refurbishment"
                className="h-[320px] sm:h-[420px] w-full object-cover transition duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(229,187,115,0.18),transparent_35%)]" />
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default CustomerDashboard;