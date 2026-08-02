import React, { useMemo, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Bell,
  Star,
  MapPin,
  MessageCircleMore,
  Phone,
  CarFront,
  Clock3,
  MapPinned,
  CalendarDays,
  NotebookPen,
  Loader2,
} from "lucide-react";

import CustomerNavbar from "../../CustomerNavbar";
import Footer from "../../../../components/dashboard/Footer";
import Logo from "../../../../assets/logo-MMC.png";
import { chauffeurBooking } from "../../../../api/mmcServices";

const ChauffeurBooking = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const selectedCar = location.state?.car || {};

  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState("cash_after_service");
  const [bookingLoading, setBookingLoading] = useState(false);

  const [formData, setFormData] = useState({
    pickupLocation: "",
    dropLocation: "",
    bookingDate: "",
    endDate: "",
    pickupTime: "",
    dropTime: "",
    notes: "",
    pickupLatitude: "22.7195687",
    pickupLongitude: "75.8577258",
    dropLatitude: "22.721755",
    dropLongitude: "75.801235",
  });

  const providerData = {
    company:
      selectedCar?.provider?.company_name ||
      selectedCar?.provider_name ||
      selectedCar?.company_name ||
      "Royal Chauffeurs",

    rating: selectedCar?.avg_rating || selectedCar?.rating || "4.8",

    reviews:
      selectedCar?.rating_count || selectedCar?.reviews_count || "2.5K trips",

    location:
      selectedCar?.address ||
      selectedCar?.preferred_areas ||
      selectedCar?.location ||
      "London, UK",

    providerImage:
      selectedCar?.provider?.logo_full_path ||
      selectedCar?.provider?.logo ||
      selectedCar?.provider_logo ||
      "https://images.unsplash.com/photo-1556740749-887f6717d7e4?auto=format&fit=crop&w=120&q=80",
  };

  const carData = {
    title:
      selectedCar?.brand && selectedCar?.model
        ? `${selectedCar.brand} ${selectedCar.model}`
        : selectedCar?.car_name || selectedCar?.name || "Mercedes S-Class",

    year: selectedCar?.manufacture_year || selectedCar?.year || "2025 Model",

    carImage:
      Array.isArray(selectedCar?.image_full_path)
        ? selectedCar?.image_full_path?.[0]
        : selectedCar?.image_full_path ||
          selectedCar?.thumbnail_full_path ||
          "https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&w=1200&q=80",

    driverName:
      selectedCar?.driver_name ||
      selectedCar?.chauffeur_name ||
      selectedCar?.provider?.contact_person_name ||
      "Esther Howard",

    driverImage:
      selectedCar?.driver_image ||
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80",

    time:
      selectedCar?.pricing_type === "hourly" ? "Hourly Ride" : "Full Day Ride",

    distance: selectedCar?.distance || "23.5 Km",

    price:
      Number(selectedCar?.hourly_rate || 0) > 0
        ? `£${Number(selectedCar?.hourly_rate).toFixed(2)}`
        : Number(selectedCar?.daily_rate || 0) > 0
        ? `£${Number(selectedCar?.daily_rate).toFixed(2)}`
        : "£85.00",
  };

  const estimatedAmount = useMemo(() => {
    const hourly = Number(selectedCar?.hourly_rate || 0);
    const daily = Number(selectedCar?.daily_rate || 0);

    if (hourly > 0) return hourly;
    if (daily > 0) return daily;
    return 85;
  }, [selectedCar]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const formatTimeTo12Hour = (time24) => {
    if (!time24) return "";

    const [hourStr, minute] = time24.split(":");
    let hour = Number(hourStr);
    const ampm = hour >= 12 ? "PM" : "AM";

    hour = hour % 12;
    if (hour === 0) hour = 12;

    return `${String(hour).padStart(2, "0")}:${minute} ${ampm}`;
  };

  const validateForm = () => {
    if (
      !formData.pickupLocation.trim() ||
      !formData.dropLocation.trim() ||
      !formData.bookingDate ||
      !formData.endDate ||
      !formData.pickupTime ||
      !formData.dropTime ||
      !formData.pickupLatitude ||
      !formData.pickupLongitude ||
      !formData.dropLatitude ||
      !formData.dropLongitude
    ) {
      alert("Please fill all required fields.");
      return false;
    }

    if (!selectedCar?.id) {
      alert("Car details not found. Please select a car again.");
      return false;
    }

    return true;
  };

  const handleOpenPaymentModal = () => {
    if (!validateForm()) return;
    setShowPaymentModal(true);
  };

  const handleFinalBooking = async () => {
    if (!validateForm()) return;

    const payload = {
      car_id: selectedCar?.id,
      start_date: formData.bookingDate,
      end_date: formData.endDate,
      pickup_time: formatTimeTo12Hour(formData.pickupTime),
      drop_time: formatTimeTo12Hour(formData.dropTime),
      pickup_type: "chauffeur",
      pickup_location: formData.pickupLocation.trim(),
      pickup_coordinates: {
        latitude: Number(formData.pickupLatitude),
        longitude: Number(formData.pickupLongitude),
      },
      drop_location: formData.dropLocation.trim(),
      drop_coordinates: {
        latitude: Number(formData.dropLatitude),
        longitude: Number(formData.dropLongitude),
      },
      payment_method: paymentMethod,
      description: formData.notes?.trim() || "Chauffeur service booking",
    };

    try {
      setBookingLoading(true);

      console.log("Sending payload:", payload);

      const bookingRes = await chauffeurBooking(payload);

      localStorage.setItem(
        "chauffeurRideBooking",
        JSON.stringify(bookingRes)
      );

      setShowPaymentModal(false);

      if (paymentMethod === "online") {
        navigate("/payment-selection", {
          state: {
            booking: bookingRes,
            car: selectedCar,
            paymentMethod,
          },
        });
      } else {
        alert("Booking placed successfully.");
        navigate("/my-bookings", {
          state: { booking: bookingRes },
        });
      }
    } catch (error) {
      console.error("Booking failed full:", error?.response?.data);
      console.error("Validation errors:", error?.response?.data?.errors);
      alert(error?.response?.data?.message || "Failed to place booking.");
    } finally {
      setBookingLoading(false);
    }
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
              <span className="absolute right-2 top-2 h-2.5 w-2.5 rounded-full bg-red-500" />
            </button>
          </div>

          <div className="grid grid-cols-1 overflow-hidden rounded-[30px] border border-white/10 bg-[#0b0f17] shadow-[0_25px_80px_rgba(0,0,0,0.45)] lg:grid-cols-2">
            <div className="relative min-h-[420px] lg:min-h-[980px]">
              <img
                src={carData.carImage}
                alt={carData.title}
                className="absolute inset-0 h-full w-full object-cover"
              />

              <div className="absolute inset-0 bg-gradient-to-br from-black/85 via-black/65 to-[#1a1206]/80" />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(229,187,115,0.22),transparent_35%),radial-gradient(circle_at_bottom_right,rgba(229,187,115,0.12),transparent_30%)]" />

              <div className="relative z-10 flex h-full flex-col justify-end p-6 sm:p-8 lg:p-12">
                <div className="mb-5 inline-flex w-fit items-center gap-2 rounded-full border border-[#e5bb73]/30 bg-black/30 px-4 py-2 text-sm text-[#f1cf95] backdrop-blur-md">
                  <span className="h-2 w-2 rounded-full bg-[#e5bb73]" />
                  Booking Details
                </div>

                <h1 className="max-w-[520px] text-3xl font-bold leading-tight sm:text-4xl xl:text-5xl">
                  Confirm Your Chauffeur Ride
                  <span className="block text-[#e5bb73]">Safe & Premium</span>
                </h1>

                <p className="mt-4 max-w-[560px] text-sm leading-7 text-white/75 sm:text-base">
                  Review your selected car, enter ride details, and confirm your
                  chauffeur booking with MMC.
                </p>
              </div>
            </div>

            <div className="flex items-center justify-center px-5 py-8 sm:px-8 sm:py-10 lg:px-12">
              <div className="w-full max-w-[620px] rounded-[28px] border border-white/10 bg-[radial-gradient(circle_at_top,rgba(229,187,115,0.12),rgba(11,15,23,0.96)_55%)] p-6 shadow-[0_15px_60px_rgba(0,0,0,0.45)] backdrop-blur-xl sm:p-8 md:p-10">
                <h2 className="text-center text-3xl font-bold text-[#e5bb73] sm:text-4xl">
                  Booking Details
                </h2>

                <div className="mt-8 rounded-[24px] border border-white/10 bg-[#111722] p-4">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <div className="h-16 w-16 overflow-hidden rounded-2xl border border-white/10 bg-white">
                        <img
                          src={providerData.providerImage}
                          alt={providerData.company}
                          className="h-full w-full object-cover"
                        />
                      </div>

                      <div>
                        <h3 className="text-2xl font-bold text-white">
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

                        <div className="mt-2 flex items-center gap-2 text-sm text-white/70">
                          <MapPin size={15} className="text-[#e5bb73]" />
                          <span>{providerData.location}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 pt-2 text-[#e5bb73]">
                      <button
                        type="button"
                        className="transition hover:scale-110"
                      >
                        <MessageCircleMore size={18} />
                      </button>
                      <button
                        type="button"
                        className="transition hover:scale-110"
                      >
                        <Phone size={18} />
                      </button>
                    </div>
                  </div>

                  <div className="mt-5 overflow-hidden rounded-[18px] border border-white/10">
                    <img
                      src={carData.carImage}
                      alt={carData.title}
                      className="h-[220px] w-full object-cover"
                    />
                  </div>

                  <div className="mt-4">
                    <h3 className="text-3xl font-bold text-white">
                      {carData.title}
                    </h3>
                    <div className="mt-2 flex items-center gap-2 text-white/70">
                      <CarFront size={16} className="text-[#e5bb73]" />
                      <span>{carData.year}</span>
                    </div>
                  </div>

                  <div className="mt-5 rounded-2xl border border-white/10 bg-black/20 p-4">
                    <div className="flex items-start gap-3">
                      <img
                        src={carData.driverImage}
                        alt={carData.driverName}
                        className="h-14 w-14 rounded-xl object-cover"
                      />

                      <div className="flex-1">
                        <h4 className="text-lg font-semibold text-white">
                          {carData.driverName}
                        </h4>

                        <div className="mt-1 flex items-center gap-2">
                          <span className="flex items-center gap-1 rounded-md bg-black px-2 py-1 text-[#f7cf6c]">
                            <Star size={13} fill="currentColor" />
                            <span className="text-xs font-bold">4.6</span>
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="mt-4 grid grid-cols-2 gap-3 text-sm text-white/80">
                      <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-3">
                        <Clock3 size={15} className="text-[#e5bb73]" />
                        <span>{carData.time}</span>
                      </div>

                      <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-3">
                        <MapPinned size={15} className="text-[#e5bb73]" />
                        <span>{carData.distance}</span>
                      </div>
                    </div>

                    <div className="mt-4 space-y-3">
                      <div className="flex h-14 items-center rounded-xl border border-white/20 bg-[#111722] px-4">
                        <span className="mr-3 h-3 w-3 rounded-full bg-green-500" />
                        <input
                          type="text"
                          name="pickupLocation"
                          value={formData.pickupLocation}
                          onChange={handleChange}
                          placeholder="Pickup Location"
                          className="h-full w-full bg-transparent text-white outline-none placeholder:text-white/40"
                        />
                      </div>

                      <div className="flex h-14 items-center rounded-xl border border-white/20 bg-[#111722] px-4">
                        <span className="mr-3 h-3 w-3 rounded-full border-2 border-red-500" />
                        <input
                          type="text"
                          name="dropLocation"
                          value={formData.dropLocation}
                          onChange={handleChange}
                          placeholder="Drop Location"
                          className="h-full w-full bg-transparent text-white outline-none placeholder:text-white/40"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div className="relative flex h-14 items-center rounded-xl border border-white/20 bg-[#111722] px-4">
                          <CalendarDays
                            size={16}
                            className="mr-3 text-[#e5bb73]"
                          />
                          <input
                            type="date"
                            name="bookingDate"
                            value={formData.bookingDate}
                            onChange={handleChange}
                            className="h-full w-full bg-transparent text-white outline-none"
                          />
                        </div>

                        <div className="relative flex h-14 items-center rounded-xl border border-white/20 bg-[#111722] px-4">
                          <CalendarDays
                            size={16}
                            className="mr-3 text-[#e5bb73]"
                          />
                          <input
                            type="date"
                            name="endDate"
                            value={formData.endDate}
                            onChange={handleChange}
                            className="h-full w-full bg-transparent text-white outline-none"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div className="relative flex h-14 items-center rounded-xl border border-white/20 bg-[#111722] px-4">
                          <Clock3 size={16} className="mr-3 text-[#e5bb73]" />
                          <input
                            type="time"
                            name="pickupTime"
                            value={formData.pickupTime}
                            onChange={handleChange}
                            className="h-full w-full bg-transparent text-white outline-none"
                          />
                        </div>

                        <div className="relative flex h-14 items-center rounded-xl border border-white/20 bg-[#111722] px-4">
                          <Clock3 size={16} className="mr-3 text-[#e5bb73]" />
                          <input
                            type="time"
                            name="dropTime"
                            value={formData.dropTime}
                            onChange={handleChange}
                            className="h-full w-full bg-transparent text-white outline-none"
                          />
                        </div>
                      </div>

                      <div className="relative rounded-xl border border-white/20 bg-[#111722] px-4 py-4">
                        <NotebookPen
                          size={16}
                          className="absolute left-4 top-4 text-[#e5bb73]"
                        />
                        <textarea
                          name="notes"
                          value={formData.notes}
                          onChange={handleChange}
                          placeholder="Add Notes (Optional)"
                          rows={3}
                          className="w-full resize-none bg-transparent pl-7 text-white outline-none placeholder:text-white/40"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 flex items-center justify-between">
                    <p className="text-xl text-white/75">Estimated Fare</p>
                    <p className="text-4xl font-bold text-[#e5bb73]">
                      £{Number(estimatedAmount).toFixed(2)}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={handleOpenPaymentModal}
                    disabled={bookingLoading}
                    className="mt-6 flex h-14 w-full items-center justify-center rounded-xl bg-[#e5bb73] font-bold text-black transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {bookingLoading ? (
                      <>
                        <Loader2 size={18} className="mr-2 animate-spin" />
                        Processing...
                      </>
                    ) : (
                      "Confirm Ride"
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {showPaymentModal && (
        <div className="fixed inset-0 z-[999] flex items-center justify-center bg-black/70 px-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-[28px] border border-white/10 bg-[#0b0f17] p-6 shadow-[0_20px_80px_rgba(0,0,0,0.6)]">
            <h3 className="text-2xl font-bold text-[#e5bb73]">
              Select Payment Method
            </h3>

            <p className="mt-2 text-sm text-white/65">
              Choose how you want to pay for this chauffeur booking.
            </p>

            <div className="mt-6 space-y-3">
              <button
                type="button"
                onClick={() => setPaymentMethod("online")}
                className={`w-full rounded-xl border px-4 py-4 text-left transition ${
                  paymentMethod === "online"
                    ? "border-[#e5bb73] bg-[#e5bb73]/10 text-white"
                    : "border-white/10 bg-white/5 text-white/80"
                }`}
              >
                <div className="font-semibold">Online Payment</div>
                <div className="mt-1 text-sm text-white/60">
                  Pay now using online payment
                </div>
              </button>

              <button
                type="button"
                onClick={() => setPaymentMethod("cash_after_service")}
                className={`w-full rounded-xl border px-4 py-4 text-left transition ${
                  paymentMethod === "cash_after_service"
                    ? "border-[#e5bb73] bg-[#e5bb73]/10 text-white"
                    : "border-white/10 bg-white/5 text-white/80"
                }`}
              >
                <div className="font-semibold">Cash After Service</div>
                <div className="mt-1 text-sm text-white/60">
                  Pay after your ride is completed
                </div>
              </button>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setShowPaymentModal(false)}
                disabled={bookingLoading}
                className="h-12 rounded-xl border border-white/10 bg-white/5 font-semibold text-white transition hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-60"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={handleFinalBooking}
                disabled={bookingLoading}
                className="flex h-12 items-center justify-center rounded-xl bg-[#e5bb73] font-bold text-black transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {bookingLoading ? (
                  <>
                    <Loader2 size={18} className="mr-2 animate-spin" />
                    Processing...
                  </>
                ) : (
                  "Continue"
                )}
              </button>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
};

export default ChauffeurBooking;