import React, { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Bell,
  MapPin,
  CalendarDays,
  CarFront,
  ChevronDown,
  Loader2,
  ShieldCheck,
  Clock3,
  Star,
  X,
} from "lucide-react";

import CustomerNavbar from "../../CustomerNavbar";
import Footer from "../../../../components/dashboard/Footer";
import Logo from "../../../../assets/logo-MMC.png";
import { getcarType} from "../../../../api/mmcServices";



const ChauffeurService = () => {
  const navigate = useNavigate();

  const [service, setservice] = useState([]);
  const [servicesLoading, setServicesLoading] = useState(false);
  const [servicesError, setServicesError] = useState("");

  const [formData, setFormData] = useState({
    postcode: "",
    travelDate: "",
    vehicleType: "",
  });

  const [showVehicleDropdown, setShowVehicleDropdown] = useState(false);
  const [showQuoteResult, setShowQuoteResult] = useState(false);
  const [showPolicy, setShowPolicy] = useState(false);
  const [agree, setAgree] = useState(false);

  const providerData = {
    id: "cffcce91-5498-4b73-b571-8e6e69bbd89d",
    company: "MMC Chauffeur Premium",
    miles: "2.1 miles",
    rating: "4.9",
    reviews: "1.9K Reviews",
    eta: "Available in 30 mins",
    quality: "Verified premium chauffeur service",
    price: "£120.00",
    logo: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80",
  };

  const getServiceId = (item) => item?.id || item?._id || "";
  const getServiceName = (item) => item?.name || item?.title || "Unnamed Service";

  useEffect(() => {
    const fetchServices = async () => {
      try {
        setServicesLoading(true);
        setServicesError("");
const data = await getcarType();
setservice(Array.isArray(data) ? data : []);

      } catch (error) {
        console.error("Chauffeur service fetch error:", error);
        setServicesError(
          error?.response?.data?.message || "Failed to fetch chauffeur services."
        );
        setservice([]);
      } finally {
        setServicesLoading(false);
      }
    };

    fetchServices();
  }, []);

  const selectedVehicleName = useMemo(() => {
    const selected = service.find((item) => getServiceId(item) === formData.vehicleType);
    return selected ? getServiceName(selected) : "";
  }, [service, formData.vehicleType]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleVehicleSelect = (serviceId) => {
    setFormData((prev) => ({
      ...prev,
      vehicleType: serviceId,
    }));
    setShowVehicleDropdown(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!agree) {
      alert("Please accept the Privacy Policy before continuing.");
      return;
    }

    if (!formData.postcode || !formData.travelDate || !formData.vehicleType) {
      alert("Please fill all fields.");
      return;
    }

    setShowQuoteResult(true);
  };

  const handleSearchAgain = () => {
    setShowQuoteResult(false);
  };

  return (
    <div className="min-h-screen bg-[#05070b] text-white">
      <CustomerNavbar />

      <section className="px-4 pb-16 pt-[120px] sm:px-6 lg:px-10">
        <div className="mx-auto max-w-[1450px]">
          <div className="relative flex items-center justify-between px-4 py-4 backdrop-blur-md sm:px-6">
            <button
              type="button"
              onClick={() => navigate(-1)}
              className="z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/80 transition hover:border-[#e5bb73]/30 hover:text-[#e5bb73]"
            >
              <ArrowLeft size={20} />
            </button>

            <img
              src={Logo}
              alt="MMC Logo"
              className="absolute left-1/2 top-1/2 h-10 w-auto -translate-x-1/2 -translate-y-1/2 sm:h-12"
            />

            <button
              type="button"
              className="relative z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/80 transition hover:border-[#e5bb73]/30 hover:text-[#e5bb73]"
            >
              <Bell size={20} />
              <span className="absolute right-2 top-2 h-2.5 w-2.5 rounded-full bg-red-500"></span>
            </button>
          </div>

          <div className="grid grid-cols-1 overflow-hidden rounded-[30px] border border-white/10 bg-[#0b0f17] shadow-[0_25px_80px_rgba(0,0,0,0.45)] lg:grid-cols-2">
            <div className="relative min-h-[420px] lg:min-h-[760px]">
              <img
                src="https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=1200&q=80"
                alt="Chauffeur Service"
                className="absolute inset-0 h-full w-full object-cover"
              />

              <div className="absolute inset-0 bg-gradient-to-br from-black/85 via-black/60 to-[#1a1206]/80" />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(229,187,115,0.22),transparent_35%),radial-gradient(circle_at_bottom_right,rgba(229,187,115,0.12),transparent_30%)]" />

              <div className="relative z-10 flex h-full flex-col justify-end p-6 sm:p-8 lg:p-12">
                <div className="mb-5 inline-flex w-fit items-center gap-2 rounded-full border border-[#e5bb73]/30 bg-black/30 px-4 py-2 text-sm text-[#f1cf95] backdrop-blur-md">
                  <span className="h-2 w-2 rounded-full bg-[#e5bb73]" />
                  Chauffeur Service
                </div>

                <h1 className="max-w-[520px] text-3xl font-bold leading-tight sm:text-4xl xl:text-5xl">
                  Find A Chauffeur Near You
                  <span className="block text-[#e5bb73]">
                    Book Your Premium Ride In Minutes
                  </span>
                </h1>

                <p className="mt-4 max-w-[560px] text-sm leading-7 text-white/75 sm:text-base">
                  Choose your area, travel date and vehicle type to find trusted
                  chauffeur providers near you through MMC.
                </p>

                <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <div className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-md">
                    <h4 className="font-semibold text-white">Premium Ride</h4>
                    <p className="mt-1 text-sm text-white/60">
                      Travel in comfort with professional chauffeurs.
                    </p>
                  </div>

                  <div className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-md">
                    <h4 className="font-semibold text-white">Trusted Drivers</h4>
                    <p className="mt-1 text-sm text-white/60">
                      Verified providers for secure and timely travel.
                    </p>
                  </div>

                  <div className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-md">
                    <h4 className="font-semibold text-white">Easy Booking</h4>
                    <p className="mt-1 text-sm text-white/60">
                      Select service and confirm your ride quickly.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-center px-5 py-8 sm:px-8 sm:py-10 lg:px-12">
              {!showQuoteResult ? (
                <form
                  onSubmit={handleSubmit}
                  className="w-full max-w-[620px] rounded-[28px] border border-white/10 bg-[radial-gradient(circle_at_top,rgba(229,187,115,0.12),rgba(11,15,23,0.96)_55%)] p-6 shadow-[0_15px_60px_rgba(0,0,0,0.45)] backdrop-blur-xl sm:p-8 md:p-10"
                >
                  <h2 className="text-center text-3xl font-bold text-[#e5bb73] sm:text-4xl">
                    Search Chauffeurs
                  </h2>

                  {servicesError && (
                    <div className="mt-5 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">
                      {servicesError}
                    </div>
                  )}

                  <div className="mt-8 space-y-5">
                    <div className="relative">
                      <MapPin
                        size={18}
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-[#e5bb73]/80"
                      />
                      <input
                        type="text"
                        name="postcode"
                        value={formData.postcode}
                        onChange={handleChange}
                        placeholder="ENTER POSTCODE"
                        className="h-14 w-full rounded-xl border border-white/10 bg-[#111722] pl-11 pr-4 text-white uppercase outline-none placeholder:text-white/35 focus:border-[#e5bb73]/50"
                      />
                    </div>

                    <div className="relative">
                      <CalendarDays
                        size={18}
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-[#e5bb73]/80"
                      />
                      <input
                        type="date"
                        name="travelDate"
                        value={formData.travelDate}
                        onChange={handleChange}
                        className="h-14 w-full rounded-xl border border-white/10 bg-[#111722] pl-11 pr-4 text-white outline-none focus:border-[#e5bb73]/50"
                      />
                    </div>

                    <div className="relative">
                      <button
                        type="button"
                        onClick={() => setShowVehicleDropdown((prev) => !prev)}
                        className="relative flex h-14 w-full items-center justify-between rounded-xl border border-white/10 bg-[#111722] pl-11 pr-4 text-left text-white outline-none"
                      >
                        <CarFront
                          size={18}
                          className="absolute left-4 top-1/2 -translate-y-1/2 text-[#e5bb73]/80"
                        />

                        <span className="block truncate pr-6 text-sm sm:text-base">
                          {selectedVehicleName
                            ? selectedVehicleName
                            : servicesLoading
                            ? "Loading vehicle types..."
                            : "SELECT VEHICLE TYPE"}
                        </span>

                        <ChevronDown
                          size={18}
                          className={`transition-transform ${
                            showVehicleDropdown ? "rotate-180" : ""
                          }`}
                        />
                      </button>

                      {showVehicleDropdown && (
                        <div className="absolute left-0 right-0 z-20 mt-2 max-h-72 overflow-y-auto rounded-2xl border border-white/10 bg-[#111722] p-3 shadow-[0_20px_50px_rgba(0,0,0,0.45)]">
                          {servicesLoading ? (
                            <div className="flex items-center justify-center gap-2 py-6 text-sm text-white/70">
                              <Loader2 size={18} className="animate-spin" />
                              Loading services...
                            </div>
                          ) : service.length === 0 ? (
                            <div className="py-4 text-sm text-white/60">
                              No chauffeur services found.
                            </div>
                          ) : (
                            <div className="space-y-2">
                              {service.map((item, index) => {
                                const serviceId = getServiceId(item);
                                const isSelected =
                                  formData.vehicleType === serviceId;

                                return (
                                  <button
                                    key={serviceId || index}
                                    type="button"
                                    onClick={() => handleVehicleSelect(serviceId)}
                                    className={`flex w-full items-center justify-between rounded-xl border px-4 py-3 text-left transition ${
                                      isSelected
                                        ? "border-[#e5bb73] bg-[#e5bb73]/10"
                                        : "border-white/10 bg-white/5 hover:border-[#e5bb73]/40"
                                    }`}
                                  >
                                    <span className="text-sm leading-5 text-white/85">
                                      {getServiceName(item)}
                                    </span>

                                    {isSelected && (
                                      <span className="text-xs font-semibold text-[#e5bb73]">
                                        Selected
                                      </span>
                                    )}
                                  </button>
                                );
                              })}
                            </div>
                          )}
                        </div>
                      )}
                    </div>

                    <label className="flex cursor-pointer items-start gap-3">
                      <input
                        type="checkbox"
                        checked={agree}
                        onChange={() => setAgree(!agree)}
                        className="mt-1 h-4 w-4 accent-[#e5bb73]"
                      />
                      <span className="text-sm leading-6 text-white/70">
                        I agree to the{" "}
                        <button
                          type="button"
                          onClick={(e) => {
                            e.preventDefault();
                            setShowPolicy(true);
                          }}
                          className="font-semibold text-[#e5bb73] underline"
                        >
                          Privacy Policy
                        </button>
                      </span>
                    </label>

                    <button
                      type="submit"
                      disabled={servicesLoading}
                      className="h-14 w-full rounded-xl bg-[#e5bb73] font-semibold text-black transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60 shadow-[0_10px_30px_rgba(229,187,115,0.25)]"
                    >
                      {servicesLoading ? "Loading..." : "Search Chauffeurs"}
                    </button>
                  </div>
                </form>
              ) : (
                <div className="w-full max-w-[620px] space-y-5">
                  <div className="rounded-2xl bg-[#e0b56e] p-4 text-black shadow-[0_10px_30px_rgba(229,187,115,0.2)]">
                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <h3 className="text-xl font-bold">Premium Chauffeur Ride</h3>
                        <p className="text-base">
                          {selectedVehicleName || "Selected Chauffeur Service"}
                        </p>
                        <p className="mt-1 text-sm">
                          {formData.postcode} • {formData.travelDate}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={handleSearchAgain}
                        className="rounded-xl border border-black/20 bg-black/5 px-4 py-2 text-sm font-medium transition hover:bg-black/10"
                      >
                        Edit
                      </button>
                    </div>
                  </div>

                  <div className="rounded-[24px] border border-white/40 bg-[radial-gradient(circle_at_center,rgba(229,187,115,0.18),rgba(11,15,23,0.96)_60%)] p-5 shadow-[0_20px_50px_rgba(0,0,0,0.45)]">
                    <div className="mb-4 flex items-center gap-3">
                      <span className="rounded-xl bg-[#e0b56e] px-4 py-2 text-sm font-semibold text-black">
                        Recommended
                      </span>
                      <span className="rounded-lg bg-black px-3 py-2 text-sm font-semibold text-white">
                        {providerData.miles}
                      </span>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="h-16 w-16 shrink-0 overflow-hidden rounded-2xl border border-white/10">
                        <img
                          src={providerData.logo}
                          alt={providerData.company}
                          className="h-full w-full object-cover"
                        />
                      </div>

                      <div className="flex-1">
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <h3 className="text-2xl font-semibold text-white">
                              {providerData.company}
                            </h3>
                            <div className="mt-2 flex items-center gap-2">
                              <span className="flex items-center gap-1 rounded-md bg-black px-2 py-1 text-[#f7cf6c]">
                                <Star size={14} fill="currentColor" />
                                <span className="text-sm font-bold">
                                  {providerData.rating}
                                </span>
                              </span>
                              <span className="text-sm text-white/60">
                                ({providerData.reviews})
                              </span>
                            </div>
                          </div>
                        </div>

                        <div className="mt-5 space-y-3 text-white/85">
                          <div className="flex items-center gap-3">
                            <Clock3 size={18} className="text-[#e0b56e]" />
                            <span>{providerData.eta}</span>
                          </div>
                          <div className="flex items-center gap-3">
                            <ShieldCheck size={18} className="text-[#e0b56e]" />
                            <span>{providerData.quality}</span>
                          </div>
                        </div>

                        <div className="mt-6 text-4xl font-bold text-[#f2c77c]">
                          {providerData.price}
                        </div>
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      const bookingState = {
                        providerId: providerData?.id,
                    car_type_id: formData.vehicleType,   // ✅ correct
                        formData,
                        selectedServiceName: selectedVehicleName,
                      };

                      localStorage.setItem(
                        "chauffeurBookingState",
                        JSON.stringify(bookingState)
                      );

                      navigate("/chauffer-search", {
                        state: bookingState,
                       });
                    }}
                    className="h-14 w-full rounded-xl bg-[#e0b56e] font-bold text-black transition hover:opacity-90"
                  >
                    BOOK CHAUFFEUR
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {showPolicy && (
        <div className="fixed inset-0 z-[999] flex items-center justify-center bg-black/70 px-4 backdrop-blur-sm">
          <div className="relative w-full max-w-2xl rounded-[28px] border border-white/10 bg-[#0b0f17] p-6 shadow-[0_20px_80px_rgba(0,0,0,0.6)] sm:p-8">
            <button
              type="button"
              onClick={() => setShowPolicy(false)}
              className="absolute right-4 top-4 rounded-full border border-white/10 bg-white/5 p-2 text-white/70 hover:text-white"
            >
              <X size={18} />
            </button>

            <h3 className="text-2xl font-bold text-[#e5bb73]">
              Privacy Policy
            </h3>

            <div className="mt-5 space-y-4 text-sm leading-7 text-white/70">
              <p>
                MMC collects your journey request details to connect you with
                relevant chauffeur service providers.
              </p>
              <p>
                Your information may include postcode, travel date, and selected
                vehicle type.
              </p>
              <p>
                We use this information only to improve your booking experience
                and help trusted providers respond to your request.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setShowPolicy(false)}
              className="mt-6 rounded-xl bg-[#e5bb73] px-5 py-3 font-semibold text-black transition hover:opacity-90"
            >
              Close
            </button>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
};

export default ChauffeurService;