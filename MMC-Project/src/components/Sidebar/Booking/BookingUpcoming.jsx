import React, { useEffect, useMemo, useState } from "react";
import {
  ArrowLeft,
  Bell,
  CalendarDays,
  CarFront,
  Clock3,
  MapPin,
  Wallet,
  ShieldCheck,
  Loader2,
  ClipboardList,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

import { customerBooking } from "../../../api/mmcServices";
import CustomerNavbar from "../../../pages/Customer/CustomerNavbar";
import Footer from "../../dashboard/Footer";
import Logo from "../../../assets/logo-MMC.png";

const BookingUpcoming = () => {
  const navigate = useNavigate();

  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState("all");

  const formatMoney = (value) => {
    if (value === null || value === undefined || value === "") return "N/A";
    return `£${value}`;
  };

  const formatDate = (value) => {
    if (!value) return "Date not available";

    const d = new Date(value);
    if (Number.isNaN(d.getTime())) return value;

    return d.toLocaleString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "numeric",
      minute: "2-digit",
    });
  };

  const formatDateRange = (start, end) => {
    if (!start && !end) return "Date not available";
    if (start && end) return `${start} to ${end}`;
    return start || end;
  };

  const parseAddress = (rawAddress) => {
    if (!rawAddress) return "Location not available";

    if (typeof rawAddress === "object") {
      return rawAddress.address || rawAddress.location || "Location not available";
    }

    if (typeof rawAddress === "string") {
      const trimmed = rawAddress.trim();
      if (!trimmed) return "Location not available";

      if (trimmed.startsWith("{") && trimmed.endsWith("}")) {
        try {
          const parsed = JSON.parse(trimmed);
          return (
            parsed?.address ||
            parsed?.street ||
            parsed?.location ||
            "Location not available"
          );
        } catch {
          return rawAddress;
        }
      }

      return rawAddress;
    }

    return "Location not available";
  };

  const getStatusUI = (status) => {
    const value = (status || "").toLowerCase();

    if (value === "pending") {
      return {
        label: "Pending",
        className:
          "border-yellow-400/30 bg-yellow-400/10 text-yellow-300",
      };
    }

    if (value === "accepted" || value === "confirmed") {
      return {
        label: "Accepted",
        className: "border-sky-400/30 bg-sky-400/10 text-sky-300",
      };
    }

    if (value === "completed" || value === "complete") {
      return {
        label: "Completed",
        className: "border-emerald-400/30 bg-emerald-400/10 text-emerald-300",
      };
    }

    if (value === "cancelled" || value === "canceled") {
      return {
        label: "Cancelled",
        className: "border-red-400/30 bg-red-400/10 text-red-300",
      };
    }

    return {
      label: status || "Unknown",
      className: "border-white/10 bg-white/5 text-white/70",
    };
  };

  const normalizeCarBooking = (item) => {
    const brand = item?.car?.brand || "";
    const model = item?.car?.model || "";
    const reg = item?.car?.registration_number || "";
    const carName =
      [brand, model].filter(Boolean).join(" ") || reg || `Car #${item?.car_id}`;

    let location = "Location not available";
    if (item?.pickup_type === "delivery") {
      location =
        item?.delivery_address ||
        item?.pickup_location ||
        item?.drop_location ||
        "Delivery location not available";
    } else {
      location =
        item?.pickup_location ||
        item?.delivery_address ||
        item?.drop_location ||
        "Location not available";
    }

    const serviceName =
      item?.car?.service_category === "car_hire"
        ? "Car Hire Booking"
        : item?.car?.service_category === "chauffeur"
        ? "Chauffeur Booking"
        : "Car Booking";

    return {
      id: item?.id || item?.booking_id,
      title: serviceName,
      subtitle: carName,
      status: item?.booking_status || "pending",
      serviceType: item?.car?.service_category || item?.booking_type || "car",
      bookingType: "car",
      provider:
        item?.car?.provider_id
          ? `Provider ID: ${item?.car?.provider_id}`
          : "Provider not available",
      date: formatDateRange(item?.start_date, item?.end_date),
      time:
        item?.pickup_time || item?.drop_time
          ? `${item?.pickup_time || "--"} - ${item?.drop_time || "--"}`
          : "Time not available",
      location,
      amount: formatMoney(item?.total_amount),
      note: item?.description || "No extra note added",
      rawStatus: (item?.booking_status || "").toLowerCase(),
    };
  };

  const normalizeRegularBooking = (item) => {
    const title =
      item?.notes ||
      item?.damage_description ||
      "Regular Service Booking";

    const subtitle =
      item?.car_model ||
      item?.car_registration_number ||
      "Vehicle not available";

    return {
      id: item?.id || item?.booking_id,
      title,
      subtitle,
      status: item?.booking_status || "pending",
      serviceType: item?.booking_type || "regular",
      bookingType: "regular",
      provider: item?.provider_id
        ? `Provider ID: ${item?.provider_id}`
        : "Provider not available",
      date: formatDate(item?.service_schedule),
      time: "Scheduled service",
      location: parseAddress(item?.service_address_location),
      amount: formatMoney(item?.total_booking_amount),
      note: item?.damage_description || item?.notes || "No description added",
      rawStatus: (item?.booking_status || "").toLowerCase(),
    };
  };

  const fetchBookings = async () => {
    try {
      setLoading(true);

      const res = await customerBooking(10, 1, "all", "all");

      const carBookings = res?.content?.car_bookings?.data || [];
      const regularBookings = res?.content?.regular_bookings?.data || [];

      const merged = [
        ...carBookings.map(normalizeCarBooking),
        ...regularBookings.map(normalizeRegularBooking),
      ];

      setBookings(merged);
    } catch (error) {
      console.log("Booking API Error:", error);
      setBookings([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  const filteredBookings = useMemo(() => {
    if (activeTab === "all") return bookings;
    return bookings.filter((item) => item.rawStatus === activeTab);
  }, [bookings, activeTab]);

  return (
    <div className="min-h-screen bg-[#05070b] text-white">
      <CustomerNavbar />

      <section className="px-4 pb-16 pt-[120px] sm:px-6 lg:px-10">
        <div className="mx-auto max-w-[1500px]">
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
                src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1200&q=80"
                alt="Upcoming Bookings"
                className="absolute inset-0 h-full w-full object-cover"
              />

              <div className="absolute inset-0 bg-gradient-to-br from-black/85 via-black/60 to-[#1a1206]/80" />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(229,187,115,0.22),transparent_35%),radial-gradient(circle_at_bottom_right,rgba(229,187,115,0.12),transparent_30%)]" />

              <div className="relative z-10 flex h-full flex-col justify-end p-6 sm:p-8 lg:p-12">
                <div className="mb-5 inline-flex w-fit items-center gap-2 rounded-full border border-[#e5bb73]/30 bg-black/30 px-4 py-2 text-sm text-[#f1cf95] backdrop-blur-md">
                  <span className="h-2 w-2 rounded-full bg-[#e5bb73]" />
                  Booking Management
                </div>

                <h1 className="max-w-[520px] text-3xl font-bold leading-tight sm:text-4xl xl:text-5xl">
                  Track Your
                  <span className="block text-[#e5bb73]">Upcoming Bookings</span>
                </h1>

                <p className="mt-4 max-w-[560px] text-sm leading-7 text-white/75 sm:text-base">
                  See all your car hire, chauffeur, and regular service bookings
                  in one premium dashboard. Check dates, location, payment, and
                  status instantly.
                </p>

                <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <div className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-md">
                    <h4 className="font-semibold text-white">Live Status</h4>
                    <p className="mt-1 text-sm text-white/60">
                      View pending, accepted, and completed bookings.
                    </p>
                  </div>

                  <div className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-md">
                    <h4 className="font-semibold text-white">Easy Tracking</h4>
                    <p className="mt-1 text-sm text-white/60">
                      Check service time, location, and amount quickly.
                    </p>
                  </div>

                  <div className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-md">
                    <h4 className="font-semibold text-white">One Place</h4>
                    <p className="mt-1 text-sm text-white/60">
                      Car bookings and service bookings together.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-center px-5 py-8 sm:px-8 sm:py-10 lg:px-12">
              <div className="w-full max-w-[680px] rounded-[28px] border border-white/10 bg-[radial-gradient(circle_at_top,rgba(229,187,115,0.12),rgba(11,15,23,0.96)_55%)] p-6 shadow-[0_15px_60px_rgba(0,0,0,0.45)] backdrop-blur-xl sm:p-8 md:p-10">
             <div className="flex flex-col items-center gap-4">
  
  {/* Heading */}
  <div>
    <h2 className="text-4xl font-bold text-[#e5bb73] sm:text-5xl">
      Your Bookings
    </h2>
    <p className="mt-2 text-xm text-white/60">
      Manage and review all your booking requests here.
    </p>
  </div>

  {/* Tabs / Chips */}
  <div className="inline-flex w-[450px] gap-8 rounded-2xl border border-white/10 bg-white/5 p-1">
    {["all", "pending", "accepted", "completed"].map((tab) => (
      <button
        key={tab}
        type="button"
        onClick={() => setActiveTab(tab)}
        className={`rounded-xl px-4 py-2 text-sm font-medium capitalize transition ${
          activeTab === tab
            ? "bg-[#e5bb73] text-black"
            : "text-white/70 hover:text-white"
        }`}
      >
        {tab}
      </button>
    ))}
  </div>

</div>

                <div className="mt-8">
                  {loading ? (
                    <div className="flex min-h-[260px] items-center justify-center rounded-2xl border border-white/10 bg-[#111722] text-white/70">
                      <div className="flex items-center gap-3">
                        <Loader2 size={20} className="animate-spin text-[#e5bb73]" />
                        Loading bookings...
                      </div>
                    </div>
                  ) : filteredBookings.length === 0 ? (
                    <div className="flex min-h-[260px] flex-col items-center justify-center rounded-2xl border border-white/10 bg-[#111722] px-6 text-center">
                      <ClipboardList size={42} className="text-[#e5bb73]" />
                      <h3 className="mt-4 text-xl font-semibold text-white">
                        No bookings found
                      </h3>
                      <p className="mt-2 max-w-sm text-sm leading-6 text-white/60">
                        There are no bookings in this section right now.
                      </p>
                    </div>
                  ) : (
                    <div className="max-h-[620px] space-y-5 overflow-y-auto pr-1">
                      {filteredBookings.map((booking) => {
                        const statusUI = getStatusUI(booking.status);

                        return (
                          <div
                            key={booking.id}
                            className="rounded-[24px] border border-white/10 bg-[#111722] p-5 shadow-[0_18px_40px_rgba(0,0,0,0.35)] transition hover:border-[#e5bb73]/30"
                          >
                            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                              <div>
                                <div className="inline-flex items-center gap-2 rounded-full border border-[#e5bb73]/20 bg-[#e5bb73]/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-[#e5bb73]">
                                  {booking.bookingType}
                                </div>

                                <h3 className="mt-3 text-xl font-semibold text-white">
                                  {booking.title}
                                </h3>

                                <p className="mt-1 text-sm text-white/55">
                                  {booking.subtitle}
                                </p>
                              </div>

                              <span
                                className={`inline-flex w-fit rounded-full border px-3 py-1 text-xs font-semibold ${statusUI.className}`}
                              >
                                {statusUI.label}
                              </span>
                            </div>

                            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                              <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                                <div className="flex items-center gap-3 text-white/80">
                                  <CalendarDays size={18} className="text-[#e5bb73]" />
                                  <span className="text-sm">{booking.date}</span>
                                </div>

                                <div className="mt-4 flex items-center gap-3 text-white/80">
                                  <Clock3 size={18} className="text-[#e5bb73]" />
                                  <span className="text-sm">{booking.time}</span>
                                </div>

                                <div className="mt-4 flex items-center gap-3 text-white/80">
                                  <MapPin size={18} className="text-[#e5bb73]" />
                                  <span className="text-sm">{booking.location}</span>
                                </div>
                              </div>

                              <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                                <div className="flex items-center gap-3 text-white/80">
                                  <CarFront size={18} className="text-[#e5bb73]" />
                                  <span className="text-sm capitalize">
                                    {booking.serviceType}
                                  </span>
                                </div>

                                <div className="mt-4 flex items-center gap-3 text-white/80">
                                  <ShieldCheck size={18} className="text-[#e5bb73]" />
                                  <span className="text-sm">{booking.provider}</span>
                                </div>

                                <div className="mt-4 flex items-center gap-3 text-white/80">
                                  <Wallet size={18} className="text-[#e5bb73]" />
                                  <span className="text-sm">
                                    Estimated Cost: {booking.amount}
                                  </span>
                                </div>
                              </div>
                            </div>

                            <div className="mt-5 rounded-2xl border border-white/10 bg-black/20 p-4">
                              <p className="text-xs uppercase tracking-[0.18em] text-white/40">
                                Note
                              </p>
                              <p className="mt-2 text-sm leading-6 text-white/70">
                                {booking.note}
                              </p>
                            </div>

                            <button
                              type="button"
                            
                              className="mt-5 h-20 w-full rounded-xl bg-[#e5bb73] font-semibold text-black transition hover:opacity-90 shadow-[0_10px_30px_rgba(229,187,115,0.25)]"
                            >
                            Caht With Provider
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  )}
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

export default BookingUpcoming;