import React from "react";
import {  useNavigate } from "react-router-dom";


const CustomerCategory = () => {
   const navigate = useNavigate();
  return (
    <section className="w-full bg-[radial-gradient(circle_at_top_left,rgba(229,187,115,0.22),transparent_35%),radial-gradient(circle_at_bottom_right,rgba(229,187,115,0.14),transparent_30%)] text-white py-20 px-4 sm:px-6 lg:px-12">
      <div className="max-w-[1300px] mx-auto space-y-16">

  
        <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-10">


          <div className="relative group">
            <img
              src="https://i.pinimg.com/736x/ec/96/f9/ec96f985bc3b4e2db5e4cae9d25df394.jpg"
              alt="Book Repair"
              className="w-full h-[320px] object-cover rounded-3xl shadow-[0_15px_50px_rgba(0,0,0,0.5)] transition duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-tr  opacity-0 group-hover:opacity-100 transition"></div>
          </div>

          <div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#e5bb73]">
              Book A Repair
            </h1>
            <p className="mt-4 text-white/70 text-lg leading-7">
              Hassle-Free Repairs at Your Fingertips. Easily book trusted
              mechanics and get your vehicle serviced without any stress.
            </p>

            <button   onClick={() => navigate("/book-valet", )} 
             className="mt-6 px-6 py-3 bg-[#e5bb73] text-black rounded-xl font-semibold hover:opacity-90 transition">
              Book Now
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-10">

          
          <div className="order-2 lg:order-1">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#e5bb73]">
              Compare Quotes
            </h1>
            <p className="mt-4 text-white/70 text-lg leading-7">
              Find the best deal for your repair. Compare multiple service
              providers and choose what fits your budget perfectly.
            </p>

            <button className="mt-6 px-6 py-3 bg-[#e5bb73] text-black rounded-xl font-semibold hover:opacity-90 transition">
              Get Quotes
            </button>
          </div>


          <div className="relative group order-1 lg:order-2">
            <img
              src="https://www.wagnerbrake.com/content/loc-na/loc-us/fmmp-wagner/en_US/technical/technical-tips/how-to-talk-to-customers-about-brake-repairs/_jcr_content/article/article-par/image_1505489138.img.jpg/mechanic-discussing-auto-repairs-with-customer-1738009802393.jpg"
              alt="Compare Quotes"
              className="w-full h-[320px] object-cover rounded-3xl shadow-[0_15px_50px_rgba(0,0,0,0.5)] transition duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 rounded-3xl from-[#e5bb73]/20 to-transparent opacity-0 group-hover:opacity-100 transition"></div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default CustomerCategory;