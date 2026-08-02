import React, { useEffect, useState } from "react";

const testimonials = [
  {
    name: "James R.",
    location: "London",
    review:
      "Absolutely seamless experience! Booked a repair and had it sorted the next day right at my doorstep. Highly recommended!",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=600&auto=format&fit=crop",
  },
  {
    name: "Sophia M.",
    location: "Manchester",
    review:
      "The technician arrived on time and completed the work professionally. Super convenient and stress-free process.",
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=600&auto=format&fit=crop",
  },
  {
    name: "Daniel K.",
    location: "Birmingham",
    review:
      "Great service quality and transparent pricing. The whole booking process was smooth and very easy to use.",
    image:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=600&auto=format&fit=crop",
  },
];

const Testimonials = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % testimonials.length);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  const activeTestimonial = testimonials[current];

  return (
    <section className=" bg-[radial-gradient(circle_at_center,_rgba(254,190,88,0.22)_0%,_rgba(0,0,0,0.94)_0%,_#000_0%)]   shadow-[0_0_25px_rgba(254,190,88,0.08)]   py-20 px-4 text-white">
      <div className="max-w-7xl h-30 mx-auto">
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-5xl font-bold">
            Customer <span className="text-[#FAD293]">Testimonials</span>
          </h2>
          <p className="text-white/60 mt-4 max-w-2xl mx-auto">
            Real feedback from happy customers who trusted MMC.
          </p>
        </div>

       <div className="max-w-5xl mx-auto"> {/* width control */}
  
  <div
    className="rounded-2xl border border-white/40 
    bg-[radial-gradient(circle_at_center,_rgba(254,190,88,0.22)_0%,_rgba(0,0,0,0.94)_68%,_#000_100%)] 
    p-8 md:p-10 
    min-h-[220px] md:min-h-[260px]  
    shadow-[0_0_25px_rgba(254,190,88,0.08)] 
    transition-all duration-500"
  >
    
    <div className="flex flex-col md:flex-row items-start gap-6">
      
      {/* Image */}
      <div className="shrink-0">
        <img
          src={activeTestimonial.image}
          alt={activeTestimonial.name}
          className="h-28 w-28 md:h-32 md:w-32 rounded-lg object-cover border border-white/20"
        />
      </div>

      {/* Content */}
      <div className="flex-1">
        
        {/* Stars */}
        <div className="flex items-center gap-2 mb-4">
          {[1, 2, 3, 4, 5].map((star) => (
            <div
              key={star}
              className="h-6 w-6 bg-[#00b67a] text-white text-sm font-bold flex items-center justify-center"
            >
              ★
            </div>
          ))}
        </div>

        {/* Review */}
        <p className="text-white/80 italic leading-7 text-base md:text-lg">
          “{activeTestimonial.review}”
        </p>

        {/* Name */}
        <p className="mt-5 text-right text-[#d7c3a0] text-base md:text-lg">
          — {activeTestimonial.name}, {activeTestimonial.location}
        </p>
      </div>
    </div>
  </div>
</div>

        {/* dots */}
        <div className="mt-6 flex justify-center gap-3">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrent(index)}
              className={`h-3 w-3 rounded-full transition-all duration-300 ${
                current === index
                  ? "bg-[#FAD293] scale-125"
                  : "bg-white/30"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;