import React, { useEffect, useMemo, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Bell,
  MapPin,
  LocateFixed,
  Star,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  UserRound,
} from "lucide-react";
import CustomerNavbar from "../../CustomerNavbar";
import Footer from "../../../../components/dashboard/Footer";
import { getCustomerCarDetails } from "../../../../api/mmcServices";

const CarDetails = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { id } = useParams();

  const stateCar = location.state || null;

  const [car, setCar] = useState(stateCar);
  const [loading, setLoading] = useState(!stateCar);
  const [activeImage, setActiveImage] = useState(0);

  useEffect(() => {
    if (stateCar?.id && String(stateCar.id) === String(id || stateCar.id)) {
      setCar(stateCar);
      setLoading(false);
      return;
    }

    if (!id) {
      setLoading(false);
      return;
    }

    const fetchCarDetails = async () => {
      try {
        setLoading(true);
        const res = await getCustomerCarDetails(id);
        const details = res?.data?.content || null;
        setCar(details);
      } catch (error) {
        console.error("Car details fetch error:", error?.response?.data || error);
        setCar(null);
      } finally {
        setLoading(false);
      }
    };

    fetchCarDetails();
  }, [id, stateCar]);

  const images = useMemo(() => {
    if (Array.isArray(car?.image_full_paths) && car.image_full_paths.length > 0) {
      return car.image_full_paths;
    }

    return [
      "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1400&q=80",
    ];
  }, [car]);

  const features = useMemo(() => {
    const items = Array.isArray(car?.features) ? [...car.features] : [];

    if (car?.air_conditioning === 1 && !items.includes("Air Conditioning")) {
      items.unshift("Air Conditioning");
    }

    return items;
  }, [car]);

  const nextImage = () => {
    setActiveImage((prev) => (prev + 1) % images.length);
  };

  const prevImage = () => {
    setActiveImage((prev) => (prev - 1 + images.length) % images.length);
  };

  const title = car?.brand || car?.model || "Car";
  const providerName = car?.provider?.company_name || "Provider";
  const typeName = car?.type?.name || "Vehicle";
  const transmission = car?.transmission_type || car?.transmission || "Manual";
  const fuelType = car?.fuel_type || "Petrol";
  const seats = car?.seating_capacity ? `${car.seating_capacity} Persons` : "N/A";
  const availableFor = car?.available_for || "Delivery";
  const terms = car?.terms_conditions || "No terms added yet.";
  const address = car?.address || car?.preferred_areas || "Location not available";
  const price =
    Number(car?.daily_rate || 0) > 0
      ? `£${Number(car.daily_rate).toFixed(2)}/day`
      : Number(car?.hourly_rate || 0) > 0
      ? `£${Number(car.hourly_rate).toFixed(2)}/hour`
      : "Price on request";

  if (loading) {
    return (
      <div className="min-h-screen bg-[#05070b] text-white">
        <CustomerNavbar />
        <section className="px-4 pt-[120px] pb-16 sm:px-6 lg:px-10">
          <div className="mx-auto max-w-[1450px]">
            <div className="rounded-[30px] border border-white/10 bg-white/5 p-10 text-center text-white/70">
              Loading car details...
            </div>
          </div>
        </section>
      </div>
    );
  }

  if (!car) {
    return (
      <div className="min-h-screen bg-[#05070b] text-white">
        <CustomerNavbar />
        <section className="px-4 pt-[120px] pb-16 sm:px-6 lg:px-10">
          <div className="mx-auto max-w-[1450px]">
            <div className="rounded-[30px] border border-white/10 bg-white/5 p-10 text-center">
              <p className="text-white/70">Car details not found.</p>
              <button
                type="button"
                onClick={() => navigate(-1)}
                className="mt-5 rounded-xl bg-[#e5bb73] px-6 py-3 font-semibold text-black"
              >
                Go Back
              </button>
            </div>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#05070b] text-white">
      <CustomerNavbar />

      <section className="px-4 pt-[120px] pb-16 sm:px-6 lg:px-10">
        <div className="mx-auto max-w-[1450px]">
          {/* Top Header */}
          <div className="relative flex items-center justify-between px-4 py-4 backdrop-blur-md sm:px-6">
            <button
              type="button"
              onClick={() => navigate(-1)}
              className="z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/80 transition hover:border-[#e5bb73]/30 hover:text-[#e5bb73]"
            >
              <ArrowLeft size={20} />
            </button>

            <h1 className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-2xl font-bold text-white sm:text-3xl">
              View Details
            </h1>

            <button
              type="button"
              className="relative z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/80 transition hover:border-[#e5bb73]/30 hover:text-[#e5bb73]"
            >
              <Bell size={20} />
              <span className="absolute right-2 top-2 h-2.5 w-2.5 rounded-full bg-red-500"></span>
            </button>
          </div>

          {/* Main Section */}
          <div className="grid grid-cols-1 overflow-hidden rounded-[30px] border border-white/10 bg-[#0b0f17] shadow-[0_25px_80px_rgba(0,0,0,0.45)] lg:grid-cols-2">
            {/* Left Side Image */}
            <div className="relative min-h-[420px] lg:min-h-[760px]">
              <img
                src={images[activeImage]}
                alt={title}
                className="absolute inset-0 h-full w-full object-cover"
              />

              <div className="absolute inset-0 bg-gradient-to-br from-black/80 via-black/45 to-[#1a1206]/75" />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(229,187,115,0.18),transparent_35%),radial-gradient(circle_at_bottom_right,rgba(229,187,115,0.10),transparent_30%)]" />

              {images.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={prevImage}
                    className="absolute left-5 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/10 bg-black/35 text-white backdrop-blur-md transition hover:bg-black/50"
                  >
                    <ChevronLeft size={22} />
                  </button>

                  <button
                    type="button"
                    onClick={nextImage}
                    className="absolute right-5 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/10 bg-black/35 text-white backdrop-blur-md transition hover:bg-black/50"
                  >
                    <ChevronRight size={22} />
                  </button>
                </>
              )}

              <div className="relative z-10 flex h-full flex-col justify-end p-6 sm:p-8 lg:p-10">
                <div className="mb-5 inline-flex w-fit items-center gap-2 rounded-full border border-[#e5bb73]/30 bg-black/30 px-4 py-2 text-sm text-[#f1cf95] backdrop-blur-md">
                  <span className="h-2 w-2 rounded-full bg-[#e5bb73]" />
                  Car Hire Service
                </div>

                <h2 className="max-w-[460px] text-3xl font-bold leading-tight sm:text-4xl xl:text-5xl">
                  {title}
                  <span className="block text-[#e5bb73]">{typeName}</span>
                </h2>

                <p className="mt-4 max-w-[520px] text-sm leading-7 text-white/75 sm:text-base">
                  Book trusted cars with MMC. Compare details, features, pricing,
                  and choose the best option for your journey.
                </p>

                {images.length > 1 && (
                  <div className="mt-6 flex gap-2">
                    {images.map((_, index) => (
                      <button
                        key={index}
                        type="button"
                        onClick={() => setActiveImage(index)}
                        className={`h-2.5 w-2.5 rounded-full transition ${
                          activeImage === index ? "bg-[#e5bb73]" : "bg-white/25"
                        }`}
                      />
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Right Side Details Card */}
            <div className="flex items-center justify-center px-5 py-8 sm:px-8 sm:py-10 lg:px-12">
              <div className="w-full max-w-[620px] rounded-[28px] border border-white/10 bg-[radial-gradient(circle_at_top,rgba(229,187,115,0.12),rgba(11,15,23,0.96)_55%)] p-6 shadow-[0_15px_60px_rgba(0,0,0,0.45)] backdrop-blur-xl sm:p-8 md:p-10">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <div className="mb-3 flex items-center gap-3 text-white/65">
                      <div className="flex h-11 w-11 items-center justify-center rounded-full bg-white/5 text-[#e5bb73]">
                        <UserRound size={20} />
                      </div>
                      <span className="text-base sm:text-lg">
                        Hosted By {providerName}
                      </span>
                    </div>

                    <h2 className="text-3xl font-bold capitalize text-white sm:text-4xl">
                      {title}
                    </h2>

                    <p className="mt-2 text-base text-white/50 sm:text-lg">
                      {typeName} | {car?.seating_capacity || "N/A"} Seater | {transmission}
                    </p>
                  </div>

                  <div className="inline-flex w-fit items-center gap-2 rounded-[18px] border border-[#e5bb73]/30 bg-[#15110a] px-4 py-3 text-[#f3cd88]">
                    <Star size={18} fill="currentColor" />
                    <span className="text-xl font-bold">4.8</span>
                  </div>
                </div>

                <div className="mt-8 border-t border-white/10 pt-6">
                  <h3 className="text-2xl font-bold text-white">Features</h3>

                  <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                    {features.length > 0 ? (
                      features.map((feature, index) => (
                        <div key={index} className="flex items-center gap-3">
                          <CheckCircle2 size={20} className="text-[#e5bb73]" />
                          <span className="text-base text-white/90 sm:text-lg">
                            {feature}
                          </span>
                        </div>
                      ))
                    ) : (
                      <p className="text-white/60">No features available.</p>
                    )}
                  </div>
                </div>

                <div className="mt-8 border-t border-white/10 pt-6">
                  <h3 className="text-2xl font-bold text-white">Specifications</h3>

                  <div className="mt-5 space-y-4">
                    <div className="flex items-center justify-between gap-4 text-base sm:text-lg">
                      <span className="text-white/45">Transmission</span>
                      <span className="text-right text-white">{transmission}</span>
                    </div>

                    <div className="flex items-center justify-between gap-4 text-base sm:text-lg">
                      <span className="text-white/45">Fuel Type</span>
                      <span className="text-right text-white">{fuelType}</span>
                    </div>

                    <div className="flex items-center justify-between gap-4 text-base sm:text-lg">
                      <span className="text-white/45">Seating Capacity</span>
                      <span className="text-right text-white">{seats}</span>
                    </div>

                    <div className="flex items-center justify-between gap-4 text-base sm:text-lg">
                      <span className="text-white/45">Available for</span>
                      <span className="text-right text-white">{availableFor}</span>
                    </div>
                  </div>
                </div>

                <div className="mt-8 border-t border-white/10 pt-6">
                  <h3 className="text-2xl font-bold text-white">Terms & Conditions</h3>
                  <p className="mt-4 text-base leading-7 text-white/60 sm:text-lg">
                    {terms}
                  </p>
                </div>

                <div className="mt-8 border-t border-white/10 pt-6">
                  <h3 className="text-2xl font-bold text-white">Car Location</h3>

                  <div className="mt-5 flex items-center justify-between gap-4 rounded-[22px] border border-white/10 bg-white/5 p-4">
                    <div className="flex items-center gap-4">
                      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#2c2316] text-[#e5bb73]">
                        <MapPin size={22} />
                      </div>

                      <div>
                        <p className="text-base text-white sm:text-lg">{address}</p>
                        <p className="mt-1 text-sm text-white/45">5 Miles Away</p>
                      </div>
                    </div>

                    <button
                      type="button"
                      className="text-[#e5bb73] transition hover:scale-110"
                    >
                      <LocateFixed size={22} />
                    </button>
                  </div>
                </div>

                <div className="mt-8 border-t border-white/10 pt-6">
                  <h3 className="text-2xl font-bold text-white">Reviews</h3>

                  <div className="mt-5 rounded-[24px] border border-white/10 bg-white/5 p-4 sm:p-5">
                    <div className="flex flex-col gap-4 sm:flex-row">
                      <img
                        src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80"
                        alt="Reviewer"
                        className="h-16 w-16 rounded-2xl object-cover"
                      />

                      <div className="flex-1">
                        <div className="mb-3 flex items-center gap-1 text-green-400">
                          <Star size={16} fill="currentColor" />
                          <Star size={16} fill="currentColor" />
                          <Star size={16} fill="currentColor" />
                          <Star size={16} fill="currentColor" />
                          <Star size={16} className="text-white/35" />
                        </div>

                        <p className="text-base italic leading-7 text-white/70">
                          “Great experience overall. Booked a BMW 5 Series. Car was clean and drove well.”
                        </p>

                        <p className="mt-3 text-right text-sm text-white/40">
                          — Liam H., Birmingham
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Price + Book Button */}
                <div className="mt-8">
                  <div className="mb-4 text-3xl font-bold text-[#f2c77c] sm:text-4xl">
                    £100.00/day
                  </div>

                <button
  type="button"
  onClick={() => navigate("/car-schedule", { state: { car } })}
  className="h-14 w-full rounded-xl bg-[#e5bb73] font-bold text-black transition hover:opacity-90 shadow-[0_10px_30px_rgba(229,187,115,0.25)]"
>
  Book Now
</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default CarDetails;