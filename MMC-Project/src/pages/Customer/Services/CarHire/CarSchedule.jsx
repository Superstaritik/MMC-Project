import React, { useMemo, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Bell,
  CalendarDays,
  CarFront,
  NotebookPen,
  X,
  CreditCard,
  Banknote,
} from "lucide-react";
import CustomerNavbar from "../../CustomerNavbar";
import Footer from "../../../../components/dashboard/Footer";
import { bookCustomerCar } from "../../../../api/mmcServices";

export const CarSchedule = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const car = location.state?.car || location.state || null;

  const [submitting, setSubmitting] = useState(false);
  const [showPaymentModal, setShowPaymentModal] = useState(false);

  const [formData, setFormData] = useState({
    start_date: "2026-05-02",
    end_date: "2026-05-02",
    pickup_time: "11:00",
    drop_time: "16:00",
    pickup_type: "pickup",
    delivery_address: "",
    delivery_latitude: 51.5074,
    delivery_longitude: -0.1278,
    payment_method: "cash_after_service",
    description: "",
  });

  const title =
    `${car?.brand || ""} ${car?.model || ""}`.trim() || "Car";

  const image =
    car?.image_full_paths?.[0] ||
    "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1200&q=80";

  const dailyRate = Number(car?.daily_rate || 0);
  const fallbackPrice = dailyRate > 0 ? dailyRate : 320;

  const totalPrice = useMemo(() => {
    const start = new Date(formData.start_date);
    const end = new Date(formData.end_date);

    if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) {
      return fallbackPrice;
    }

    const diffMs = end.getTime() - start.getTime();
    const diffDays = Math.max(1, Math.ceil(diffMs / (1000 * 60 * 60 * 24)) + 1);

    const deliveryFee = formData.pickup_type === "delivery" ? 15 : 0;

    return diffDays * fallbackPrice + deliveryFee;
  }, [formData.start_date, formData.end_date, formData.pickup_type, fallbackPrice]);

  const formatDateTimeValue = (date, time) => {
    if (!date || !time) return "";
    const [hour, minute] = time.split(":");
    const dateObj = new Date(`${date}T${hour}:${minute}:00`);

    return new Intl.DateTimeFormat("en-GB", {
      day: "2-digit",
      month: "short",
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    }).format(dateObj);
  };

  const displayPickup = formatDateTimeValue(formData.start_date, formData.pickup_time);
  const displayDrop = formatDateTimeValue(formData.end_date, formData.drop_time);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handlePickupType = (type) => {
    setFormData((prev) => ({
      ...prev,
      pickup_type: type,
      delivery_address: type === "pickup" ? "" : prev.delivery_address,
    }));
  };

  const handleOpenPaymentModal = () => {
    if (!car?.id) {
      alert("Car details missing.");
      return;
    }

    if (formData.pickup_type === "delivery" && !formData.delivery_address.trim()) {
      alert("Please enter delivery address.");
      return;
    }

    setShowPaymentModal(true);
  };

  const handleSubmit = async () => {
    if (!car?.id) {
      alert("Car details missing.");
      return;
    }

    if (formData.pickup_type === "delivery" && !formData.delivery_address.trim()) {
      alert("Please enter delivery address.");
      return;
    }

    try {
      setSubmitting(true);

      const payload = {
        car_id: String(car.id),
        start_date: formData.start_date,
        end_date: formData.end_date,
        pickup_time: convertTo12Hour(formData.pickup_time),
        drop_time: convertTo12Hour(formData.drop_time),
        pickup_type: formData.pickup_type === "pickup" ? "pickup" : "delivery",
        delivery_address:
          formData.pickup_type === "delivery" ? formData.delivery_address : "",
        delivery_latitude:
          formData.pickup_type === "delivery" ? formData.delivery_latitude : "",
        delivery_longitude:
          formData.pickup_type === "delivery" ? formData.delivery_longitude : "",
        payment_method: formData.payment_method,
        description: formData.description,
      };

      const res = await bookCustomerCar(payload);
      console.log("CAR BOOK RESPONSE:", res?.data);

      alert(res?.data?.message || "Booking placed successfully");
      setShowPaymentModal(false);
      navigate(-1);
    } catch (error) {
      console.error("Booking error:", error?.response?.data || error);
      alert(error?.response?.data?.message || "Booking failed");
    } finally {
      setSubmitting(false);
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

            <h1 className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-2xl font-bold text-white sm:text-3xl">
              Schedule
            </h1>

            <button
              type="button"
              className="relative z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/80 transition hover:border-[#e5bb73]/30 hover:text-[#e5bb73]"
            >
              <Bell size={20} />
              <span className="absolute right-2 top-2 h-2.5 w-2.5 rounded-full bg-red-500"></span>
            </button>
          </div>

          <div className="grid grid-cols-1 overflow-hidden rounded-[30px] border border-white/10 bg-[#0b0f17] shadow-[0_25px_80px_rgba(0,0,0,0.45)] lg:grid-cols-2">
            {/* Left Side */}
            <div className="relative min-h-[420px] lg:min-h-[760px]">
              <img
                src={image}
                alt={title}
                className="absolute inset-0 h-full w-full object-cover"
              />

              <div className="absolute inset-0 bg-gradient-to-br from-black/85 via-black/55 to-[#1a1206]/80" />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(229,187,115,0.22),transparent_35%),radial-gradient(circle_at_bottom_right,rgba(229,187,115,0.12),transparent_30%)]" />

              <div className="relative z-10 flex h-full flex-col justify-end p-6 sm:p-8 lg:p-12">
                <div className="mb-5 inline-flex w-fit items-center gap-2 rounded-full border border-[#e5bb73]/30 bg-black/30 px-4 py-2 text-sm text-[#f1cf95] backdrop-blur-md">
                  <span className="h-2 w-2 rounded-full bg-[#e5bb73]" />
                  Car Hire Booking
                </div>

                <h2 className="max-w-[520px] text-3xl font-bold leading-tight sm:text-4xl xl:text-5xl">
                  Schedule Your Ride
                  <span className="block text-[#e5bb73]">Quickly & Easily</span>
                </h2>

                <p className="mt-4 max-w-[560px] text-sm leading-7 text-white/75 sm:text-base">
                  Choose your pickup and drop time, select delivery option, and
                  confirm your booking with MMC in just a few steps.
                </p>
              </div>
            </div>

            {/* Right Side Form */}
            <div className="flex items-center justify-center px-5 py-8 sm:px-8 sm:py-10 lg:px-12">
              <div className="w-full max-w-[620px] rounded-[28px] border border-white/10 bg-[radial-gradient(circle_at_top,rgba(229,187,115,0.12),rgba(11,15,23,0.96)_55%)] p-6 shadow-[0_15px_60px_rgba(0,0,0,0.45)] backdrop-blur-xl sm:p-8 md:p-10">
                <div className="mb-6 flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-4">
                  <img
                    src={image}
                    alt={title}
                    className="h-20 w-24 rounded-xl object-cover"
                  />
                  <div>
                    <h2 className="text-2xl font-bold capitalize text-white">{title}</h2>
                    <p className="mt-1 text-sm text-white/60">
                      {car?.type?.name || "Vehicle"} | {car?.seating_capacity || "N/A"} Seater
                    </p>
                  </div>
                </div>

                <div className="space-y-6">
                  {/* Select Date and Time */}
                  <div>
                    <div className="mb-3 flex items-center gap-2 text-[#f1cf95]">
                      <CalendarDays size={18} />
                      <h3 className="text-xl font-semibold text-white">
                        Select Date and Time
                      </h3>
                    </div>

                    <div className="space-y-4">
                      <div>
                        <label className="mb-2 block text-sm text-white/70">
                          Pickup Date & Time
                        </label>

                        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                          <input
                            type="date"
                            name="start_date"
                            value={formData.start_date}
                            onChange={handleChange}
                            className="h-14 rounded-xl border border-white/15 bg-[#111722] px-4 text-white outline-none focus:border-[#e5bb73]/50"
                          />
                          <input
                            type="time"
                            name="pickup_time"
                            value={formData.pickup_time}
                            onChange={handleChange}
                            className="h-14 rounded-xl border border-white/15 bg-[#111722] px-4 text-white outline-none focus:border-[#e5bb73]/50"
                          />
                        </div>

                        <p className="mt-2 text-sm text-white/45">{displayPickup}</p>
                      </div>

                      <div>
                        <label className="mb-2 block text-sm text-white/70">
                          Drop-off Date & Time
                        </label>

                        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                          <input
                            type="date"
                            name="end_date"
                            value={formData.end_date}
                            onChange={handleChange}
                            className="h-14 rounded-xl border border-white/15 bg-[#111722] px-4 text-white outline-none focus:border-[#e5bb73]/50"
                          />
                          <input
                            type="time"
                            name="drop_time"
                            value={formData.drop_time}
                            onChange={handleChange}
                            className="h-14 rounded-xl border border-white/15 bg-[#111722] px-4 text-white outline-none focus:border-[#e5bb73]/50"
                          />
                        </div>

                        <p className="mt-2 text-sm text-white/45">{displayDrop}</p>
                      </div>
                    </div>
                  </div>

                  {/* Pickup Type */}
                  <div>
                    <div className="mb-3 flex items-center gap-2 text-[#f1cf95]">
                      <CarFront size={18} />
                      <h3 className="text-xl font-semibold text-white">
                        How do you want to get the car?
                      </h3>
                    </div>

                    <div className="space-y-3">
                      <button
                        type="button"
                        onClick={() => handlePickupType("pickup")}
                        className={`w-full rounded-xl border p-4 text-left transition ${
                          formData.pickup_type === "pickup"
                            ? "border-[#e5bb73] bg-[#e5bb73]/10"
                            : "border-white/15 bg-white/5"
                        }`}
                      >
                        <div className="flex items-start gap-3">
                          <span
                            className={`mt-1 h-4 w-4 rounded-full border ${
                              formData.pickup_type === "pickup"
                                ? "border-[#e5bb73] bg-[#e5bb73]"
                                : "border-[#e5bb73]"
                            }`}
                          />
                          <div>
                            <p className="text-base font-medium text-white">
                              Pick it up myself
                            </p>
                            <p className="mt-1 text-sm text-white/60">
                              Collect the car from the provider’s listed location.
                            </p>
                          </div>
                        </div>
                      </button>

                      <button
                        type="button"
                        onClick={() => handlePickupType("delivery")}
                        className={`w-full rounded-xl border p-4 text-left transition ${
                          formData.pickup_type === "delivery"
                            ? "border-[#e5bb73] bg-[#e5bb73]/10"
                            : "border-white/15 bg-white/5"
                        }`}
                      >
                        <div className="flex items-start gap-3">
                          <span
                            className={`mt-1 h-4 w-4 rounded-full border ${
                              formData.pickup_type === "delivery"
                                ? "border-[#e5bb73] bg-[#e5bb73]"
                                : "border-[#e5bb73]"
                            }`}
                          />
                          <div>
                            <p className="text-base font-medium text-white">
                              Deliver to my address
                            </p>
                            <p className="mt-1 text-sm text-white/60">
                              Have the car brought to your doorstep at your selected time.
                            </p>
                            <p className="mt-1 text-sm font-medium text-[#e5bb73]">
                              Delivery Fee: £15
                            </p>
                          </div>
                        </div>
                      </button>
                    </div>

                    {formData.pickup_type === "delivery" && (
                      <div className="mt-4">
                        <label className="mb-2 block text-sm text-white/70">
                          Delivery Address
                        </label>
                        <input
                          type="text"
                          name="delivery_address"
                          value={formData.delivery_address}
                          onChange={handleChange}
                          placeholder="Enter delivery address"
                          className="h-14 w-full rounded-xl border border-white/15 bg-[#111722] px-4 text-white outline-none placeholder:text-white/35 focus:border-[#e5bb73]/50"
                        />
                      </div>
                    )}
                  </div>

                  {/* Description */}
                  <div>
                    <div className="mb-3 flex items-center gap-2 text-[#f1cf95]">
                      <NotebookPen size={18} />
                      <h4 className="text-base font-semibold text-white">Description</h4>
                    </div>

                    <textarea
                      name="description"
                      value={formData.description}
                      onChange={handleChange}
                      placeholder="Add any special request..."
                      rows={4}
                      className="w-full resize-none rounded-xl border border-white/15 bg-[#111722] px-4 py-4 text-white outline-none placeholder:text-white/35 focus:border-[#e5bb73]/50"
                    />
                  </div>

                  {/* Price + Button */}
                  <div className="border-t border-white/10 pt-6">
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                      <div>
                        <p className="text-3xl font-bold text-white">£{totalPrice}</p>
                        <p className="mt-1 text-sm font-semibold uppercase tracking-wide text-[#e5bb73]">
                          Total Price
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={handleOpenPaymentModal}
                        className="h-14 rounded-xl bg-[#e5bb73] px-8 font-bold text-black transition hover:opacity-90"
                      >
                        Proceed to Pay
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PAYMENT MODAL */}
      {showPaymentModal && (
        <div className="fixed inset-0 z-[999] flex items-center justify-center bg-black/70 px-4 backdrop-blur-sm">
          <div className="relative w-full max-w-[560px] rounded-[28px] border border-white/10 bg-[#0b0f17] p-6 shadow-[0_25px_80px_rgba(0,0,0,0.55)] sm:p-8">
            <button
              type="button"
              onClick={() => setShowPaymentModal(false)}
              className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/70 transition hover:text-[#e5bb73]"
            >
              <X size={18} />
            </button>

            <h3 className="text-2xl font-bold text-white">Select Your Payment</h3>
            <p className="mt-2 text-sm text-white/60">
              Review booking details and choose your payment method.
            </p>

            <div className="mt-6 rounded-2xl border border-white/10 bg-white/5 p-4">
              <div className="flex items-center justify-between text-sm text-white/70">
                <span>Car</span>
                <span className="font-medium text-white">{title}</span>
              </div>

              <div className="mt-2 flex items-center justify-between text-sm text-white/70">
                <span>Pickup Type</span>
                <span className="font-medium capitalize text-white">
                  {formData.pickup_type}
                </span>
              </div>

              <div className="mt-2 flex items-center justify-between text-sm text-white/70">
                <span>Total Amount</span>
                <span className="text-lg font-bold text-[#e5bb73]">£{totalPrice}</span>
              </div>
            </div>

            <div className="mt-6">
              <h4 className="mb-3 text-base font-semibold text-white">Payment Method</h4>

              <div className="space-y-3">
                <button
                  type="button"
                  onClick={() =>
                    setFormData((prev) => ({
                      ...prev,
                      payment_method: "online_payment",
                    }))
                  }
                  className={`w-full rounded-xl border p-4 text-left transition ${
                    formData.payment_method === "online_payment"
                      ? "border-[#e5bb73] bg-[#e5bb73]/10"
                      : "border-white/15 bg-white/5"
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <CreditCard className="mt-0.5 text-[#e5bb73]" size={18} />
                    <div>
                      <p className="font-medium text-white">Online Payment</p>
                      <p className="mt-1 text-sm text-white/60">
                        Pay securely using online payment.
                      </p>
                    </div>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() =>
                    setFormData((prev) => ({
                      ...prev,
                      payment_method: "cash_after_service",
                    }))
                  }
                  className={`w-full rounded-xl border p-4 text-left transition ${
                    formData.payment_method === "cash_after_service"
                      ? "border-[#e5bb73] bg-[#e5bb73]/10"
                      : "border-white/15 bg-white/5"
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <Banknote className="mt-0.5 text-[#e5bb73]" size={18} />
                    <div>
                      <p className="font-medium text-white">Cash After Service</p>
                      <p className="mt-1 text-sm text-white/60">
                        Pay after the service is completed.
                      </p>
                    </div>
                  </div>
                </button>
              </div>
            </div>

            <div className="mt-6">
              <button
                type="button"
                onClick={handleSubmit}
                disabled={submitting}
                className="h-14 w-full rounded-xl bg-[#e5bb73] font-bold text-black transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {submitting ? "Confirming..." : "Confirm Booking"}
              </button>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
};

function convertTo12Hour(time24) {
  if (!time24) return "";
  const [hourStr, minute] = time24.split(":");
  let hour = Number(hourStr);
  const ampm = hour >= 12 ? "PM" : "AM";

  hour = hour % 12;
  hour = hour === 0 ? 12 : hour;

  return `${String(hour).padStart(2, "0")}:${minute} ${ampm}`;
}

export default CarSchedule;