import React, { useEffect, useMemo, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import {
  ArrowLeft,
  Bell,
  MapPin,
  CarFront,
  Wrench,
  FileText,
  X,
  Pencil,
  Star,
  Clock3,
  ShieldCheck,
  Car,
  CalendarDays,
  ChevronDown,
  Loader2,
} from "lucide-react";

import CustomerNavbar from "../CustomerNavbar";
import Footer from "../../../components/dashboard/Footer";
import Logo from "../../../assets/logo-MMC.png";
import { getCategoryByService } from "../../../api/mmcServices";

const Modification = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const categoryId = location.state?.categoryId || "";

  const [formData, setFormData] = useState({
    postcode: "",
    registrationNumber: "",
    fixingType: [],
    manufactureYear: "",
    damageDescription: "",
  });

  const [services, setServices] = useState([]);
  const [servicesLoading, setServicesLoading] = useState(false);
  const [servicesError, setServicesError] = useState("");

  const [agree, setAgree] = useState(false);
  const [showPolicy, setShowPolicy] = useState(false);
  const [showQuoteResult, setShowQuoteResult] = useState(false);
  const [showProviderProfile, setShowProviderProfile] = useState(false);
  const [showFixDropdown, setShowFixDropdown] = useState(false);
 const providerData = {
  id: "cffcce91-5498-4b73-b571-8e6e69bbd89d",
  company: "MMC Smart repair",
  miles: "1.2 miles",
  rating: "4.8",
  reviews: "2.3K Reviews",
  eta: "2–3 hours",
  quality: "verified quality service",
  price: "£180.00",
  logo: "https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&w=300&q=80",
  workImages: [
    "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1486006920555-c77dcf18193c?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1517524206127-48bbd363f3d7?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=800&q=80",
  ],
};

  const getServiceId = (item) => item?._id || item?.id || item?.name || "";

  useEffect(() => {
    const fetchServices = async () => {
      if (!categoryId) {
        setServices([]);
        setServicesError("Category ID not found.");
        return;
      }

      try {
        setServicesLoading(true);
        setServicesError("");

        const res = await getCategoryByService(categoryId, 10, 1);
        const apiData = res?.data?.content?.data || [];

        setServices(Array.isArray(apiData) ? apiData : []);
      } catch (error) {
        console.error("Service fetch error:", error);
        setServicesError(
          error?.response?.data?.message || "Failed to fetch services."
        );
        setServices([]);
      } finally {
        setServicesLoading(false);
      }
    };

    fetchServices();
  }, [categoryId]);

  const selectedServiceNames = useMemo(() => {
    return services
      .filter((item) => formData.fixingType.includes(getServiceId(item)))
      .map((item) => item?.name)
      .filter(Boolean);
  }, [services, formData.fixingType]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleFixingTypeChange = (serviceId) => {
    if (!serviceId) return;

    setFormData((prev) => {
      const alreadySelected = prev.fixingType.includes(serviceId);

      return {
        ...prev,
        fixingType: alreadySelected
          ? prev.fixingType.filter((item) => item !== serviceId)
          : [...prev.fixingType, serviceId],
      };
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!agree) {
      alert("Please accept the Privacy Policy before submitting.");
      return;
    }

    if (
      !formData.postcode ||
      !formData.registrationNumber ||
      formData.fixingType.length === 0 ||
      !formData.manufactureYear ||
      !formData.damageDescription
    ) {
      alert("Please fill all fields.");
      return;
    }

    const payload = {
      categoryId,
      postcode: formData.postcode,
      registrationNumber: formData.registrationNumber,
      fixingType: formData.fixingType,
      manufactureYear: formData.manufactureYear,
      damageDescription: formData.damageDescription,
    };

    console.log("Final Payload:", payload);
    setShowQuoteResult(true);
    setShowFixDropdown(false);
  };

  const handleEdit = () => {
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
                src="https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&w=1200&q=80"
                alt="Modification"
                className="absolute inset-0 h-full w-full object-cover"
              />

              <div className="absolute inset-0 bg-gradient-to-br from-black/85 via-black/60 to-[#1a1206]/80" />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(229,187,115,0.22),transparent_35%),radial-gradient(circle_at_bottom_right,rgba(229,187,115,0.12),transparent_30%)]" />

              <div className="relative z-10 flex h-full flex-col justify-end p-6 sm:p-8 lg:p-12">
                <div className="mb-5 inline-flex w-fit items-center gap-2 rounded-full border border-[#e5bb73]/30 bg-black/30 px-4 py-2 text-sm text-[#f1cf95] backdrop-blur-md">
                  <span className="h-2 w-2 rounded-full bg-[#e5bb73]" />
                  Modification Service
                </div>

                <h1 className="max-w-[520px] text-3xl font-bold leading-tight sm:text-4xl xl:text-5xl">
                  Get Your Modification Quotes
                  <span className="block text-[#e5bb73]">Quickly & Easily</span>
                </h1>

                <p className="mt-4 max-w-[560px] text-sm leading-7 text-white/75 sm:text-base">
                  Tell us your vehicle details and what modification you need.
                  MMC helps you compare trusted modification quotes so you can
                  choose the best option for your car.
                </p>

                <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <div className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-md">
                    <h4 className="font-semibold text-white">Fast Quotes</h4>
                    <p className="mt-1 text-sm text-white/60">
                      Get multiple repair estimates easily.
                    </p>
                  </div>

                  <div className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-md">
                    <h4 className="font-semibold text-white">Trusted Experts</h4>
                    <p className="mt-1 text-sm text-white/60">
                      Connect with reliable service providers.
                    </p>
                  </div>

                  <div className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-md">
                    <h4 className="font-semibold text-white">Easy Booking</h4>
                    <p className="mt-1 text-sm text-white/60">
                      Choose the best quote and book instantly.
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
                  <div className="text-center lg:text-left">
                    <h2 className="text-center text-3xl font-bold text-[#e5bb73] sm:text-4xl">
                      Get Your Modification Quote now
                    </h2>
                  </div>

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
                        placeholder="Enter postcode"
                        className="h-14 w-full rounded-xl border border-white/10 bg-[#111722] pl-11 pr-4 text-white outline-none placeholder:text-white/35 focus:border-[#e5bb73]/50"
                      />
                    </div>

                    <div className="relative">
                      <CarFront
                        size={18}
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-[#e5bb73]/80"
                      />
                      <input
                        type="text"
                        name="registrationNumber"
                        value={formData.registrationNumber}
                        onChange={handleChange}
                        placeholder="Enter car registration number"
                        className="h-14 w-full rounded-xl border border-white/10 bg-[#111722] pl-11 pr-4 text-white outline-none placeholder:text-white/35 focus:border-[#e5bb73]/50"
                      />
                    </div>

                    <div className="relative">
                      <button
                        type="button"
                        onClick={() => setShowFixDropdown((prev) => !prev)}
                        className="relative flex h-14 w-full items-center justify-between rounded-xl border border-white/10 bg-[#111722] pl-11 pr-4 text-left text-white outline-none focus:border-[#e5bb73]/50"
                      >
                        <Wrench
                          size={18}
                          className="absolute left-4 top-1/2 -translate-y-1/2 text-[#e5bb73]/80"
                        />

                        <span className="block truncate pr-6 text-sm sm:text-base">
                          {selectedServiceNames.length > 0
                            ? selectedServiceNames.join(", ")
                            : servicesLoading
                            ? "Loading services..."
                            : "Select Modification Type"}
                        </span>

                        <ChevronDown
                          size={18}
                          className={`transition-transform ${
                            showFixDropdown ? "rotate-180" : ""
                          }`}
                        />
                      </button>

                      {showFixDropdown && (
                        <div className="absolute left-0 right-0 z-20 mt-2 max-h-72 overflow-y-auto rounded-2xl border border-white/10 bg-[#111722] p-3 shadow-[0_20px_50px_rgba(0,0,0,0.45)]">
                          {servicesLoading ? (
                            <div className="flex items-center justify-center gap-2 py-6 text-sm text-white/70">
                              <Loader2 size={18} className="animate-spin" />
                              Loading services...
                            </div>
                          ) : servicesError ? (
                            <div className="py-4 text-sm text-red-400">
                              {servicesError}
                            </div>
                          ) : services.length === 0 ? (
                            <div className="py-4 text-sm text-white/60">
                              No services found.
                            </div>
                          ) : (
                            <div className="space-y-2">
                              {services.map((item, index) => {
                                const serviceId = getServiceId(item);
                                const isChecked =
                                  serviceId &&
                                  formData.fixingType.includes(serviceId);

                                return (
                                  <label
                                    key={serviceId || index}
                                    className="flex cursor-pointer items-start gap-3 rounded-xl border border-white/10 bg-white/5 px-4 py-3 transition hover:border-[#e5bb73]/40"
                                  >
                                    <input
                                      type="checkbox"
                                      checked={!!isChecked}
                                      onChange={() =>
                                        handleFixingTypeChange(serviceId)
                                      }
                                      className="mt-1 h-4 w-4 accent-[#e5bb73]"
                                    />
                                    <span className="text-sm leading-5 text-white/80">
                                      {item?.name || "Unnamed Service"}
                                    </span>
                                  </label>
                                );
                              })}
                            </div>
                          )}
                        </div>
                      )}
                    </div>

                    <div className="relative">
                      <CalendarDays
                        size={18}
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-[#e5bb73]/80"
                      />
                      <select
                        name="manufactureYear"
                        value={formData.manufactureYear}
                        onChange={handleChange}
                        className="h-14 w-full appearance-none rounded-xl border border-white/10 bg-[#111722] pl-11 pr-4 text-white outline-none focus:border-[#e5bb73]/50"
                      >
                        <option value="">Manufacture Year</option>
                        {Array.from({ length: 25 }, (_, i) => {
                          const year = new Date().getFullYear() - i;
                          return (
                            <option key={year} value={year}>
                              {year}
                            </option>
                          );
                        })}
                      </select>
                    </div>

                    <div className="relative">
                      <FileText
                        size={18}
                        className="absolute left-4 top-5 text-[#e5bb73]/80"
                      />
                      <textarea
                        name="damageDescription"
                        value={formData.damageDescription}
                        onChange={handleChange}
                        placeholder="Describe the modification in detail"
                        rows="5"
                        className="w-full resize-none rounded-xl border border-white/10 bg-[#111722] py-4 pl-11 pr-4 text-white outline-none placeholder:text-white/35 focus:border-[#e5bb73]/50"
                      />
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
                      {servicesLoading ? "Loading..." : "Get Quotes Now"}
                    </button>
                  </div>
                </form>
              ) : (
                <div className="w-full max-w-[620px] space-y-5">
                  <div className="rounded-2xl bg-[#e0b56e] p-4 text-black shadow-[0_10px_30px_rgba(229,187,115,0.2)]">
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex items-center gap-3">
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-black/20 bg-black/5">
                          <Car size={28} />
                        </div>
                        <div>
                          <h3 className="text-xl font-bold">BMW 3 SERIES 2023</h3>
                          <p className="text-base">
                            {selectedServiceNames.length > 0
                              ? selectedServiceNames.join(", ")
                              : "Modification service"}
                          </p>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={handleEdit}
                        className="flex h-10 w-10 items-center justify-center rounded-xl border border-black/20 bg-black/5 transition hover:bg-black/10"
                      >
                        <Pencil size={18} />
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
                      <button
                        type="button"
                        onClick={() => setShowProviderProfile(true)}
                        className="h-16 w-16 shrink-0 overflow-hidden rounded-2xl border border-white/10"
                      >
                        <img
                          src={providerData.logo}
                          alt={providerData.company}
                          className="h-full w-full object-cover"
                        />
                      </button>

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

                          <button
                            type="button"
                            onClick={() => setShowProviderProfile(true)}
                            className="rounded-lg border border-[#e0b56e]/50 px-3 py-2 text-sm text-[#e0b56e] hover:bg-[#e0b56e]/10"
                          >
                            Profile
                          </button>
                        </div>

                        <div className="mt-5 space-y-3 text-white/85">
                          <div className="flex items-center gap-3">
                            <Clock3 size={18} className="text-[#e0b56e]" />
                            <span>Estimated time {providerData.eta}</span>
                          </div>
                          <div className="flex items-center gap-3">
                            <ShieldCheck
                              size={18}
                              className="text-[#e0b56e]"
                            />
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
      categoryId,
      formData,
      selectedServiceNames,
    };

    console.log("BOOK BTN CLICKED");
    console.log("sending state =>", bookingState);

    localStorage.setItem("scheduleBookingState", JSON.stringify(bookingState));

    navigate("/schedule-booking", {
      state: bookingState,
    });
  }}
  className="h-14 w-full rounded-xl bg-[#e0b56e] font-bold text-black transition hover:opacity-90"
>
  BOOK WITH MMC
</button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {showProviderProfile && (
        <div className="fixed inset-0 z-[999] flex items-center justify-center bg-black/75 px-4 backdrop-blur-sm">
          <div className="relative w-full max-w-6xl overflow-hidden rounded-[28px] border border-white/10 bg-[#0b0f17] shadow-[0_20px_80px_rgba(0,0,0,0.6)]">
            <button
              type="button"
              onClick={() => setShowProviderProfile(false)}
              className="absolute right-4 top-4 z-20 rounded-full border border-white/10 bg-white/5 p-2 text-white/70 hover:text-white"
            >
              <X size={18} />
            </button>

            <div className="grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr]">
              <div className="border-b border-white/10 p-6 lg:border-b-0 lg:border-r">
                <div className="flex items-center gap-4">
                  <img
                    src={providerData.logo}
                    alt={providerData.company}
                    className="h-20 w-20 rounded-2xl object-cover"
                  />
                  <div>
                    <h2 className="text-3xl font-bold text-white">
                      {providerData.company}
                    </h2>
                    <p className="mt-1 text-white/60">
                      Trusted smart repair specialist near you
                    </p>
                  </div>
                </div>

                <div className="mt-8 grid grid-cols-2 gap-4">
                  <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                    <p className="text-sm text-white/50">Rating</p>
                    <p className="mt-2 text-xl font-bold text-[#e5bb73]">
                      {providerData.rating}
                    </p>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                    <p className="text-sm text-white/50">Reviews</p>
                    <p className="mt-2 text-xl font-bold text-[#e5bb73]">
                      {providerData.reviews}
                    </p>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                    <p className="text-sm text-white/50">Distance</p>
                    <p className="mt-2 text-xl font-bold text-[#e5bb73]">
                      {providerData.miles}
                    </p>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                    <p className="text-sm text-white/50">Estimate</p>
                    <p className="mt-2 text-xl font-bold text-[#e5bb73]">
                      {providerData.eta}
                    </p>
                  </div>
                </div>

                <div className="mt-8 rounded-2xl border border-white/10 bg-white/5 p-5">
                  <h3 className="text-xl font-semibold text-white">
                    About Provider
                  </h3>
                  <p className="mt-3 leading-7 text-white/65">
                    MMC Smart Repair provides paint correction, dent removal,
                    bumper repairs, scratch removal, and bodywork solutions with
                    fast turnaround and verified quality service.
                  </p>
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-2xl font-bold text-[#e5bb73]">My Work</h3>
                <p className="mt-2 text-white/60">
                  Recent work and completed smart repair projects.
                </p>

                <div className="mt-6 grid grid-cols-2 gap-4">
                  {providerData.workImages.map((img, index) => (
                    <div
                      key={index}
                      className="overflow-hidden rounded-2xl border border-white/10 bg-white/5"
                    >
                      <img
                        src={img}
                        alt={`Work ${index + 1}`}
                        className="h-40 w-full object-cover transition duration-300 hover:scale-105"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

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
                MMC collects your vehicle and repair request details to connect
                you with relevant service providers and generate quotes.
              </p>
              <p>
                Your information may include postcode, vehicle registration,
                selected repair type, and damage description.
              </p>
              <p>
                We use this information only to improve your service experience,
                process requests, and help trusted providers respond to your
                inquiry.
              </p>
              <p>
                We do not share your personal information beyond what is needed
                to provide repair quote services through the MMC platform.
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

export default Modification;