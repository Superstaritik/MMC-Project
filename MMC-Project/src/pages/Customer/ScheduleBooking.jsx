import React, { useEffect, useMemo, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import {
  ArrowLeft,
  Bell,
  CalendarDays,
  MapPin,
  CircleHelp,
  Smartphone,
  House,
  ChevronLeft,
  ChevronRight,
  Check,
  CarFront,
  Wrench,
  ReceiptText,
  X,
  Star,
  Loader2,
} from "lucide-react";
import CustomerNavbar from "../Customer/CustomerNavbar";
import Footer from "../../components/dashboard/Footer";
import Logo from "../../assets/logo-MMC.png";
import API from "../../api/client";
import { getProviderSlots, getProviderQuestions } from "../../api/mmcServices";

const ScheduleBooking = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const savedState = JSON.parse(
    localStorage.getItem("scheduleBookingState") || "{}"
  );

  const passedState = location.state || savedState || {};

  const {
    providerId,
    categoryId,
    formData: previousFormData,
    selectedServiceNames = [],
  } = passedState;

  const today = new Date();

  const [selectedDate, setSelectedDate] = useState(today);
  const [showCalendarPanel, setShowCalendarPanel] = useState(true);
  const [showNativeCalendar, setShowNativeCalendar] = useState(false);
  const [showSuccessPopup, setShowSuccessPopup] = useState(false);
  const [showPaymentPopup, setShowPaymentPopup] = useState(false);

  const [slotOptions, setSlotOptions] = useState([]);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [slotsLoading, setSlotsLoading] = useState(false);
  const [slotsError, setSlotsError] = useState("");

  const [providerQuestions, setProviderQuestions] = useState([]);
  const [questionsLoading, setQuestionsLoading] = useState(false);
  const [questionsError, setQuestionsError] = useState("");
  const [questionAnswers, setQuestionAnswers] = useState({});

  const [bookingType, setBookingType] = useState("Flexible Booking");
  const [serviceLocation, setServiceLocation] = useState("Mobile Repair");
  const [paymentMethod, setPaymentMethod] = useState("cash_after_service");
  const [serviceAddressId] = useState("6");
  const [zoneId] = useState("a1614dbe-4732-11ee-9702-dee6e8d77be4");
  const [carImage, setCarImage] = useState(null);

  const [bookingLoading, setBookingLoading] = useState(false);
  const [bookingError, setBookingError] = useState("");

  const visibleDays = useMemo(() => {
    const start = new Date(selectedDate);
    const arr = [];

    for (let i = -3; i <= 3; i++) {
      const d = new Date(start);
      d.setDate(start.getDate() + i);
      arr.push(d);
    }

    return arr;
  }, [selectedDate]);

  const providerData = {
    company: "Motor market connect",
    rating: "4.8",
    reviews: "2.3K Reviews",
    estimate: "£180.00",
    vehicle: previousFormData?.registrationNumber
      ? `Reg: ${previousFormData.registrationNumber}`
      : "Vehicle not selected",
    repairType:
      selectedServiceNames?.length > 0
        ? selectedServiceNames.join(", ")
        : "Modification Service",
    location: previousFormData?.postcode || "Location not available",
  };

  const dayLabel = (date) =>
    date.toLocaleDateString("en-US", { weekday: "short" });

  const monthLabel = (date) =>
    date.toLocaleDateString("en-US", { month: "short" });

  const fullDateLabel = (date) =>
    date.toLocaleDateString("en-GB", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });

  const isSameDay = (a, b) =>
    a.getDate() === b.getDate() &&
    a.getMonth() === b.getMonth() &&
    a.getFullYear() === b.getFullYear();

  const shiftDays = (amount) => {
    const next = new Date(selectedDate);
    next.setDate(next.getDate() + amount);
    setSelectedDate(next);
  };

  const handleCalendarChange = (e) => {
    if (!e.target.value) return;
    setSelectedDate(new Date(e.target.value));
    setShowNativeCalendar(false);
  };

  const formatInputDate = (date) => {
    const yyyy = date.getFullYear();
    const mm = `${date.getMonth() + 1}`.padStart(2, "0");
    const dd = `${date.getDate()}`.padStart(2, "0");
    return `${yyyy}-${mm}-${dd}`;
  };

  const formatSlotLabel = (start, end) => {
    const format12 = (time24) => {
      const [h = "00", m = "00"] = String(time24).split(":");
      let hour = parseInt(h, 10);
      const ampm = hour >= 12 ? "PM" : "AM";
      hour = hour % 12 || 12;
      return `${String(hour).padStart(2, "0")}:${m}${ampm}`;
    };

    return `${format12(start)} - ${format12(end)}`;
  };

  const formatServiceSchedule = (date, slot) => {
    const yyyy = date.getFullYear();
    const mm = `${date.getMonth() + 1}`.padStart(2, "0");
    const dd = `${date.getDate()}`.padStart(2, "0");
    return `${yyyy}-${mm}-${dd} ${slot.start_time}`;
  };

  const mapBookingTypeForApi = () => {
    return bookingType === "Emergency Priority" ? "emergency" : "normal";
  };

  const mapServiceLocationForApi = () => {
    return serviceLocation === "Mobile Repair" ? "customer" : "workshop";
  };

  const handleCarImageChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setCarImage(file);
    }
  };

  const handleQuestionAnswerChange = (questionId, value) => {
    setQuestionAnswers((prev) => ({
      ...prev,
      [questionId]: value,
    }));
  };

  const parseQuestionOptions = (options) => {
    if (!options) return [];

    if (Array.isArray(options)) {
      return options.filter(Boolean).map((item) => String(item).trim());
    }

    if (typeof options === "string") {
      const trimmed = options.trim();

      try {
        const parsed = JSON.parse(trimmed);
        if (Array.isArray(parsed)) {
          return parsed.filter(Boolean).map((item) => String(item).trim());
        }
      } catch (e) {}

      return trimmed
        .split(",")
        .map((item) => item.trim())
        .filter(Boolean)
        .map((item) => {
          const lower = item.toLowerCase();
          if (lower === "yes") return "Yes";
          if (lower === "no") return "No";
          return item;
        });
    }

    return [];
  };

  const fetchSlots = async () => {
    try {
      setSlotsLoading(true);
      setSlotsError("");

      if (!providerId) {
        setSlotOptions([]);
        setSelectedSlot(null);
        setSlotsError("Provider id missing.");
        return;
      }

      const date = formatInputDate(selectedDate);
      const res = await getProviderSlots(providerId, date);

      const rawSlots = Array.isArray(res)
        ? res
        : Array.isArray(res?.content)
        ? res.content
        : Array.isArray(res?.data?.content?.data)
        ? res.data.content.data
        : Array.isArray(res?.data?.content)
        ? res.data.content
        : [];

      const mappedSlots = rawSlots
        .filter((item) => item?.is_active !== false)
        .map((item) => ({
          id: item?.id,
          start_time: item?.start_time,
          end_time: item?.end_time,
          label: formatSlotLabel(item?.start_time, item?.end_time),
          max_bookings: item?.max_bookings,
        }))
        .filter((item) => item.id && item.start_time);

      setSlotOptions(mappedSlots);
      setSelectedSlot((prev) => {
        if (prev?.id) {
          const matched = mappedSlots.find((slot) => slot.id === prev.id);
          if (matched) return matched;
        }
        return mappedSlots[0] || null;
      });
    } catch (error) {
      console.error("Slots API error:", error);
      setSlotOptions([]);
      setSelectedSlot(null);
      setSlotsError(
        error?.response?.data?.message || "Slots fetch nahi ho paaye."
      );
    } finally {
      setSlotsLoading(false);
    }
  };

  const fetchProviderQuestions = async () => {
    try {
      setQuestionsLoading(true);
      setQuestionsError("");

      if (!providerId || !categoryId) {
        setProviderQuestions([]);
        setQuestionAnswers({});
        return;
      }

      console.log("Questions API params:", { providerId, categoryId });

      const res = await getProviderQuestions(providerId, categoryId);

      console.log("Questions API raw response:", res);

      const rawQuestions = Array.isArray(res)
        ? res
        : Array.isArray(res?.content)
        ? res.content
        : Array.isArray(res?.content?.data)
        ? res.content.data
        : Array.isArray(res?.data)
        ? res.data
        : Array.isArray(res?.data?.content)
        ? res.data.content
        : Array.isArray(res?.data?.content?.data)
        ? res.data.content.data
        : [];

      console.log("Parsed questions:", rawQuestions);

      const activeQuestions = rawQuestions.filter(
        (item) => item?.is_active !== false
      );

      setProviderQuestions(activeQuestions);

      setQuestionAnswers((prev) => {
        const nextAnswers = {};

        activeQuestions.forEach((q) => {
          const qid = q?.id;
          const type = String(
            q?.question_type || q?.type || ""
          ).toLowerCase();
          const options = parseQuestionOptions(q?.options);

          if (!qid) return;

          if (prev[qid] !== undefined) {
            nextAnswers[qid] = prev[qid];
            return;
          }

          if (
            type === "yes_no" ||
            type === "yes-no" ||
            type === "boolean"
          ) {
            nextAnswers[qid] = "Yes";
          } else if (options.length > 0) {
            nextAnswers[qid] = options[0];
          } else {
            nextAnswers[qid] = "";
          }
        });

        return nextAnswers;
      });
    } catch (error) {
      console.error("Questions API error full:", error);
      console.error("Questions API error response:", error?.response?.data);

      setProviderQuestions([]);
      setQuestionAnswers({});
      setQuestionsError(
        error?.response?.data?.message ||
          error?.message ||
          "Questions fetch nahi ho paaye."
      );
    } finally {
      setQuestionsLoading(false);
    }
  };

  useEffect(() => {
    fetchSlots();
  }, [providerId, selectedDate]);

  useEffect(() => {
    if (providerId && categoryId) {
      fetchProviderQuestions();
    } else {
      setProviderQuestions([]);
      setQuestionAnswers({});
    }
  }, [providerId, categoryId]);

  const handleConfirmBooking = async () => {
    setBookingError("");

    if (!providerId) {
      setBookingError("Provider id missing.");
      return;
    }

    if (!previousFormData?.postcode) {
      setBookingError("Postcode missing.");
      return;
    }

    if (!previousFormData?.registrationNumber) {
      setBookingError("Car registration number missing.");
      return;
    }

    if (!previousFormData?.manufactureYear) {
      setBookingError("Car manufacture year missing.");
      return;
    }

    if (!previousFormData?.damageDescription) {
      setBookingError("Damage description missing.");
      return;
    }

    if (!selectedSlot?.id) {
      setBookingError("Please select a time slot.");
      return;
    }

    for (const question of providerQuestions) {
      if (question?.is_required) {
        const answer = questionAnswers[question?.id];
        const questionText =
          question?.question_text ||
          question?.question ||
          question?.label ||
          "this question";

        if (
          answer === undefined ||
          answer === null ||
          String(answer).trim() === ""
        ) {
          setBookingError(`Please answer: ${questionText}`);
          return;
        }
      }
    }

    try {
      setBookingLoading(true);

      const cartData = {
        provider_id: providerId,
        service_id:
          Array.isArray(previousFormData?.fixingType) &&
          previousFormData.fixingType.length > 0
            ? previousFormData.fixingType[0]
            : "",
        category_id: categoryId,
        quantity: 1,
        is_terms_accepted: 1,
      };

      const cartRes = await API.post("/customer/cart/add", cartData, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });

      console.log("Cart Add API response:", cartRes?.data);

      const message = cartRes?.data?.message || "";

      if (
        message.toLowerCase().includes("failed") ||
        cartRes?.data?.status === false
      ) {
        setBookingError(message || "Failed to add to cart.");
        return;
      }

      setShowPaymentPopup(true);
    } catch (error) {
      console.error("Cart Add API error:", error);
      setBookingError(
        error?.response?.data?.message ||
          error?.message ||
          "Cart processing failed. Please try again."
      );
    } finally {
      setBookingLoading(false);
    }
  };

  const handleFinalBooking = async (method) => {
    setBookingError("");
    setPaymentMethod(method);

    try {
      setBookingLoading(true);

      const bookingFormData = new FormData();

      bookingFormData.append("payment_method", method);
      bookingFormData.append("service_address_id", serviceAddressId);
      bookingFormData.append(
        "service_schedule",
        formatServiceSchedule(selectedDate, selectedSlot)
      );
      bookingFormData.append("service_location", mapServiceLocationForApi());
      bookingFormData.append("booking_type", mapBookingTypeForApi());
      bookingFormData.append("selected_slot_id", selectedSlot.id);
      bookingFormData.append("provider_id", providerId);
      bookingFormData.append(
        "damage_description",
        previousFormData.damageDescription
      );
      bookingFormData.append(
        "car_registration_number",
        previousFormData.registrationNumber
      );
      bookingFormData.append("postcode", previousFormData.postcode);
      bookingFormData.append(
        "car_manufacture_year",
        previousFormData.manufactureYear
      );
      bookingFormData.append("zone_id", zoneId);

      providerQuestions.forEach((question) => {
        const qid = question?.id;
        const answer = questionAnswers[qid];

        if (qid && answer !== undefined) {
          bookingFormData.append(`answers[${qid}]`, answer || "N/A");
        }
      });

      if (Array.isArray(previousFormData?.fixingType)) {
        previousFormData.fixingType.forEach((item, index) => {
          bookingFormData.append(`service_ids[${index}]`, item);
        });
      }

      if (categoryId) {
        bookingFormData.append("category_id", categoryId);
      }

      if (carImage) {
        bookingFormData.append("car_image", carImage);
      }

      const res = await API.post(
        "/customer/booking/request/send",
        bookingFormData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );

      console.log("Booking API response:", res?.data);

      const responseCode = res?.data?.response_code;
      const message = res?.data?.message || "";

      if (
        responseCode === "booking_place_fail_200" ||
        message.toLowerCase().includes("failed")
      ) {
        setBookingError(message || "Booking failed.");
        setShowPaymentPopup(false);
        return;
      }

      setShowPaymentPopup(false);
      setShowSuccessPopup(true);
      localStorage.removeItem("scheduleBookingState");
    } catch (error) {
      console.error("Booking API error:", error);
      setBookingError(
        error?.response?.data?.message ||
          error?.message ||
          "Booking failed. Please try again."
      );
      setShowPaymentPopup(false);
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
              <span className="absolute right-2 top-2 h-2.5 w-2.5 rounded-full bg-red-500"></span>
            </button>
          </div>

          <div className="grid grid-cols-1 overflow-hidden rounded-[30px] border border-white/10 bg-[#0b0f17] shadow-[0_25px_80px_rgba(0,0,0,0.45)] lg:grid-cols-2">
            <div className="relative min-h-[420px] lg:min-h-[980px]">
              <img
                src="https://images.unsplash.com/photo-1486006920555-c77dcf18193c?auto=format&fit=crop&w=1200&q=80"
                alt="Schedule Booking"
                className="absolute inset-0 h-full w-full object-cover"
              />

              <div className="absolute inset-0 bg-gradient-to-br from-black/85 via-black/60 to-[#1a1206]/80" />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(229,187,115,0.22),transparent_35%),radial-gradient(circle_at_bottom_right,rgba(229,187,115,0.12),transparent_30%)]" />

              <div className="relative z-10 flex h-full flex-col justify-end p-6 sm:p-8 lg:p-12">
                <div className="mb-5 inline-flex w-fit items-center gap-2 rounded-full border border-[#e5bb73]/30 bg-black/30 px-4 py-2 text-sm text-[#f1cf95] backdrop-blur-md">
                  <span className="h-2 w-2 rounded-full bg-[#e5bb73]" />
                  Schedule Booking
                </div>

                <h1 className="max-w-[520px] text-3xl font-bold leading-tight sm:text-4xl xl:text-5xl">
                  Book Your Service
                  <span className="block text-[#e5bb73]">
                    At Your Preferred Time
                  </span>
                </h1>

                <p className="mt-4 max-w-[560px] text-sm leading-7 text-white/75 sm:text-base">
                  Choose your preferred date, available slot, booking type, and
                  service location. Complete your booking easily with MMC.
                </p>
              </div>
            </div>

            <div className="flex items-center justify-center px-5 py-8 sm:px-8 sm:py-10 lg:px-12">
              <div className="w-full max-w-[620px] rounded-[28px] border border-white/10 bg-[radial-gradient(circle_at_top,rgba(229,187,115,0.12),rgba(11,15,23,0.96)_55%)] p-6 shadow-[0_15px_60px_rgba(0,0,0,0.45)] backdrop-blur-xl sm:p-8 md:p-10">
                <div className="text-center lg:text-left">
                  <h2 className="text-3xl font-bold text-[#e5bb73] sm:text-4xl">
                    Schedule Booking
                  </h2>
                  <p className="mt-3 text-sm text-white/60 sm:text-base">
                    Choose your slot and confirm your booking.
                  </p>
                </div>

                <div className="mt-8 space-y-8">
                  <div>
                    <div className="mb-4 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <CalendarDays size={18} className="text-[#e5bb73]" />
                        <h2 className="text-[16px] font-semibold">Date and Time</h2>
                      </div>

                      <button
                        type="button"
                        onClick={() => setShowCalendarPanel(!showCalendarPanel)}
                        className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#e5bb73]/40 bg-[#e5bb73]/10 text-[#e5bb73] transition hover:bg-[#e5bb73]/20"
                      >
                        <CalendarDays size={18} />
                      </button>
                    </div>

                    {showCalendarPanel && (
                      <div className="rounded-2xl border border-white/30 p-3">
                        <div className="mb-3 flex items-center justify-between">
                          <button
                            type="button"
                            onClick={() => shiftDays(-1)}
                            className="text-white/70 hover:text-[#e5bb73]"
                          >
                            <ChevronLeft size={20} />
                          </button>

                          <button
                            type="button"
                            onClick={() => setShowNativeCalendar(!showNativeCalendar)}
                            className="rounded-xl border border-[#e5bb73]/40 bg-[#e5bb73]/10 px-3 py-1 text-sm text-[#e5bb73]"
                          >
                            {monthLabel(selectedDate)} {selectedDate.getFullYear()}
                          </button>

                          <button
                            type="button"
                            onClick={() => shiftDays(1)}
                            className="text-white/70 hover:text-[#e5bb73]"
                          >
                            <ChevronRight size={20} />
                          </button>
                        </div>

                        {showNativeCalendar && (
                          <div className="mb-4">
                            <input
                              type="date"
                              value={formatInputDate(selectedDate)}
                              onChange={handleCalendarChange}
                              className="h-12 w-full rounded-xl border border-white/10 bg-[#111722] px-4 text-white outline-none"
                            />
                          </div>
                        )}

                        <div className="grid grid-cols-7 gap-2">
                          {visibleDays.map((date, index) => {
                            const active = isSameDay(date, selectedDate);

                            return (
                              <button
                                key={index}
                                type="button"
                                onClick={() => setSelectedDate(date)}
                                className={`rounded-xl border px-2 py-2 text-center transition ${
                                  active
                                    ? "border-[#e5bb73] bg-[#e5bb73] text-black"
                                    : "border-[#e5bb73]/60 bg-transparent text-[#f4d089]"
                                }`}
                              >
                                <p className="text-xs">{dayLabel(date).slice(0, 1)}</p>
                                <p className="mt-1 text-base font-semibold">
                                  {date.getDate()}
                                </p>
                              </button>
                            );
                          })}
                        </div>

                        <div className="mt-4">
                          <p className="mb-3 text-sm text-white/70">
                            Available slots
                          </p>

                          {slotsLoading ? (
                            <div className="flex items-center gap-2 text-white/70">
                              <Loader2 size={18} className="animate-spin" />
                              Loading slots...
                            </div>
                          ) : slotsError ? (
                            <div className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">
                              {slotsError}
                            </div>
                          ) : slotOptions.length === 0 ? (
                            <div className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white/70">
                              No slots available for selected date.
                            </div>
                          ) : (
                            <div className="flex gap-3 overflow-x-auto pb-1">
                              {slotOptions.map((slot) => {
                                const active = selectedSlot?.id === slot.id;
                                return (
                                  <button
                                    key={slot.id}
                                    type="button"
                                    onClick={() => setSelectedSlot(slot)}
                                    className={`min-w-[160px] rounded-xl border px-4 py-3 text-sm whitespace-nowrap transition ${
                                      active
                                        ? "border-[#e5bb73] bg-[#e5bb73] text-black"
                                        : "border-white/30 bg-transparent text-white/80"
                                    }`}
                                  >
                                    {slot.label}
                                  </button>
                                );
                              })}
                            </div>
                          )}
                        </div>
                      </div>
                    )}
                  </div>

                  <div>
                    <p className="mb-3 text-[16px] font-semibold text-white">
                      Choose Booking type
                    </p>

                    <div className="grid grid-cols-2 gap-3">
                      <button
                        type="button"
                        onClick={() => setBookingType("Flexible Booking")}
                        className={`rounded-xl border px-4 py-4 text-sm transition ${
                          bookingType === "Flexible Booking"
                            ? "border-[#e5bb73] bg-[#e5bb73] text-black"
                            : "border-white/30 text-white/80"
                        }`}
                      >
                        Flexible Booking
                      </button>

                      <button
                        type="button"
                        onClick={() => setBookingType("Emergency Priority")}
                        className={`rounded-xl border px-4 py-4 text-sm transition ${
                          bookingType === "Emergency Priority"
                            ? "border-[#e5bb73] bg-[#e5bb73] text-black"
                            : "border-white/30 text-white/80"
                        }`}
                      >
                        Emergency Priority
                      </button>
                    </div>
                  </div>

                  <div>
                    <div className="mb-3 flex items-center gap-2">
                      <MapPin size={18} className="text-[#e5bb73]" />
                      <h2 className="text-[16px] font-semibold">Service Location</h2>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <button
                        type="button"
                        onClick={() => setServiceLocation("Mobile Repair")}
                        className={`flex items-center justify-center gap-2 rounded-xl border px-4 py-4 text-sm transition ${
                          serviceLocation === "Mobile Repair"
                            ? "border-[#e5bb73] bg-[#e5bb73] text-black"
                            : "border-white/30 text-white/80"
                        }`}
                      >
                        <Smartphone size={18} />
                        Mobile Repair
                      </button>

                      <button
                        type="button"
                        onClick={() => setServiceLocation("Workshop")}
                        className={`flex items-center justify-center gap-2 rounded-xl border px-4 py-4 text-sm transition ${
                          serviceLocation === "Workshop"
                            ? "border-[#e5bb73] bg-[#e5bb73] text-black"
                            : "border-white/30 text-white/80"
                        }`}
                      >
                        <House size={18} />
                        Workshop
                      </button>
                    </div>
                  </div>

                  <div>
                    <div className="mb-3 flex items-center gap-2">
                      <CircleHelp size={18} className="text-[#e5bb73]" />
                      <h2 className="text-[16px] font-semibold">
                        Additional Questions
                      </h2>
                    </div>

                    <div className="space-y-6">
                      {questionsLoading ? (
                        <div className="flex items-center gap-2 text-white/70">
                          <Loader2 size={18} className="animate-spin" />
                          Loading questions...
                        </div>
                      ) : questionsError ? (
                        <div className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">
                          {questionsError}
                        </div>
                      ) : providerQuestions.length === 0 ? (
                        <div className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white/70">
                          No additional questions found.
                        </div>
                      ) : (
                        providerQuestions.map((question) => {
                          const questionId = question?.id;
                          const questionText =
                            question?.question_text ||
                            question?.question ||
                            question?.label ||
                            question?.name ||
                            "Question";

                          const questionType = String(
                            question?.question_type || question?.type || ""
                          ).toLowerCase();

                          const answerValue = questionAnswers[questionId] || "";
                          const options = parseQuestionOptions(question?.options);

                          if (
                            questionType === "yes_no" ||
                            questionType === "yes-no" ||
                            questionType === "boolean"
                          ) {
                            const yesNoOptions =
                              options.length > 0 ? options : ["Yes", "No"];

                            return (
                              <div key={questionId}>
                                <p className="mb-3 text-white/90">{questionText}</p>
                                <div className="grid grid-cols-2 gap-3">
                                  {yesNoOptions.map((item) => (
                                    <button
                                      key={item}
                                      type="button"
                                      onClick={() =>
                                        handleQuestionAnswerChange(questionId, item)
                                      }
                                      className={`rounded-xl border px-4 py-3 text-sm transition ${
                                        answerValue === item
                                          ? "border-[#e5bb73] bg-[#e5bb73] text-black"
                                          : "border-white/30 text-white/80"
                                      }`}
                                    >
                                      {item}
                                    </button>
                                  ))}
                                </div>
                              </div>
                            );
                          }

                          if (options.length > 0) {
                            return (
                              <div key={questionId}>
                                <p className="mb-3 text-white/90">{questionText}</p>
                                <div className="grid grid-cols-2 gap-3">
                                  {options.map((item) => (
                                    <button
                                      key={item}
                                      type="button"
                                      onClick={() =>
                                        handleQuestionAnswerChange(questionId, item)
                                      }
                                      className={`rounded-xl border px-4 py-3 text-sm transition ${
                                        answerValue === item
                                          ? "border-[#e5bb73] bg-[#e5bb73] text-black"
                                          : "border-white/30 text-white/80"
                                      }`}
                                    >
                                      {item}
                                    </button>
                                  ))}
                                </div>
                              </div>
                            );
                          }

                          return (
                            <div key={questionId}>
                              <p className="mb-3 text-white/90">{questionText}</p>
                              <textarea
                                rows="5"
                                value={answerValue}
                                onChange={(e) =>
                                  handleQuestionAnswerChange(
                                    questionId,
                                    e.target.value
                                  )
                                }
                                className="w-full resize-none rounded-xl border border-white/30 bg-transparent px-4 py-4 text-white outline-none placeholder:text-white/30"
                                placeholder="Write here..."
                              />
                            </div>
                          );
                        })
                      )}

                      <div>
                        <p className="mb-3 text-white/90">Car Image</p>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleCarImageChange}
                          className="block w-full rounded-xl border border-white/30 bg-transparent px-4 py-3 text-sm text-white file:mr-4 file:rounded-lg file:border-0 file:bg-[#e5bb73] file:px-4 file:py-2 file:text-sm file:font-semibold file:text-black"
                        />
                      </div>
                    </div>
                  </div>

                  {bookingError && (
                    <div className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">
                      {bookingError}
                    </div>
                  )}

                  <button
                    type="button"
                    onClick={handleConfirmBooking}
                    disabled={bookingLoading || !selectedSlot}
                    className="flex h-14 w-full items-center justify-center gap-2 rounded-xl bg-[#e5bb73] text-lg font-semibold text-black transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {bookingLoading && <Loader2 size={20} className="animate-spin" />}
                    {bookingLoading ? "Booking..." : "Confirm & Book Now"}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {showPaymentPopup && (
        <div className="fixed inset-0 z-[999] flex items-center justify-center bg-black/80 px-4 py-4 backdrop-blur-sm">
          <div className="relative w-full max-w-[400px] rounded-[28px] border border-white/10 bg-[radial-gradient(circle_at_center,rgba(229,187,115,0.14),rgba(5,7,11,0.98)_62%)] p-6 shadow-[0_25px_100px_rgba(0,0,0,0.6)] text-center">
            <button
              type="button"
              onClick={() => setShowPaymentPopup(false)}
              className="absolute right-4 top-4 rounded-full border border-white/10 bg-white/5 p-2 text-white/70 transition hover:text-white"
            >
              <X size={18} />
            </button>

            <h2 className="mt-2 mb-6 text-2xl font-semibold text-[#e5bb73]">
              Select Payment Method
            </h2>

            <div className="space-y-4">
              <button
                type="button"
                onClick={() => handleFinalBooking("online")}
                disabled={bookingLoading}
                className="flex w-full items-center justify-center rounded-xl border border-[#e5bb73]/50 bg-[#e5bb73]/10 px-4 py-4 text-base font-medium text-[#e5bb73] transition hover:bg-[#e5bb73]/20 disabled:opacity-50"
              >
                {bookingLoading && paymentMethod === "online" ? (
                  <Loader2 size={18} className="mr-2 animate-spin" />
                ) : null}
                Pay Online
              </button>

              <button
                type="button"
                onClick={() => handleFinalBooking("cash_after_service")}
                disabled={bookingLoading}
                className="flex w-full items-center justify-center rounded-xl border border-[#e5bb73]/50 bg-[#e5bb73]/10 px-4 py-4 text-base font-medium text-[#e5bb73] transition hover:bg-[#e5bb73]/20 disabled:opacity-50"
              >
                {bookingLoading && paymentMethod === "cash_after_service" ? (
                  <Loader2 size={18} className="mr-2 animate-spin" />
                ) : null}
                Cash after Service
              </button>
            </div>

            {bookingError && (
              <div className="mt-4 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">
                {bookingError}
              </div>
            )}
          </div>
        </div>
      )}

      {showSuccessPopup && (
        <div className="fixed inset-0 z-[999] flex items-center justify-center bg-black/80 px-4 py-4 backdrop-blur-sm">
          <div className="relative max-h-[90vh] w-full max-w-[720px] overflow-y-auto rounded-[28px] border border-white/10 bg-[radial-gradient(circle_at_center,rgba(229,187,115,0.14),rgba(5,7,11,0.98)_62%)] p-5 shadow-[0_25px_100px_rgba(0,0,0,0.6)] sm:p-6 lg:p-7">
            <button
              type="button"
              onClick={() => setShowSuccessPopup(false)}
              className="absolute right-4 top-4 rounded-full border border-white/10 bg-white/5 p-2 text-white/70 transition hover:text-white"
            >
              <X size={18} />
            </button>

            <div className="flex flex-col items-center text-center">
              <div className="flex h-20 w-20 items-center justify-center rounded-full bg-[#e5bb73] text-black shadow-[0_10px_30px_rgba(229,187,115,0.25)] sm:h-24 sm:w-24">
                <Check size={40} strokeWidth={3} />
              </div>

              <h2 className="mt-4 text-2xl font-semibold text-[#e5bb73] sm:text-3xl lg:text-4xl">
                Booking Confirmed
              </h2>
            </div>

            <div className="mt-6 rounded-2xl border border-white/20 p-4 sm:p-5">
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <CalendarDays size={18} className="mt-1 text-[#e5bb73]" />
                  <div>
                    <p className="text-xs text-white/60 sm:text-sm">Date and time</p>
                    <p className="text-base font-medium text-white sm:text-xl">
                      {fullDateLabel(selectedDate)}, {selectedSlot?.label}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Wrench size={18} className="mt-1 text-[#e5bb73]" />
                  <div>
                    <p className="text-xs text-white/60 sm:text-sm">Repair type</p>
                    <p className="text-base font-medium text-white sm:text-xl">
                      {providerData.repairType}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <CarFront size={18} className="mt-1 text-[#e5bb73]" />
                  <div>
                    <p className="text-xs text-white/60 sm:text-sm">Vehicle</p>
                    <p className="text-base font-medium text-white sm:text-xl">
                      {providerData.vehicle}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin size={18} className="mt-1 text-[#e5bb73]" />
                  <div>
                    <p className="text-xs text-white/60 sm:text-sm">Location</p>
                    <p className="text-base font-medium uppercase text-white sm:text-xl">
                      {providerData.location}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <ReceiptText size={18} className="mt-1 text-[#e5bb73]" />
                  <div>
                    <p className="text-xs text-white/60 sm:text-sm">Estimated quote</p>
                    <p className="text-3xl font-bold text-[#f2c77c] sm:text-4xl">
                      {providerData.estimate}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 rounded-xl bg-white/5 p-3">
                  <div className="flex h-14 w-14 items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-black sm:h-16 sm:w-16">
                    <img
                      src={Logo}
                      alt="MMC"
                      className="h-8 w-auto object-contain sm:h-10"
                    />
                  </div>

                  <div>
                    <p className="text-base font-medium text-white sm:text-lg">
                      {providerData.company}
                    </p>
                    <div className="mt-1 flex items-center gap-2">
                      <span className="flex items-center gap-1 rounded-md bg-black px-2 py-1 text-[#f7cf6c]">
                        <Star size={12} fill="currentColor" />
                        <span className="text-xs font-bold sm:text-sm">
                          {providerData.rating}
                        </span>
                      </span>
                      <span className="text-xs text-white/60 sm:text-sm">
                        ({providerData.reviews})
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <button
              type="button"
              className="mt-5 h-11 w-full rounded-xl border border-[#e5bb73]/50 bg-transparent text-sm font-semibold text-[#e5bb73] transition hover:bg-[#e5bb73]/10 sm:h-12 sm:text-base"
            >
              View Booking
            </button>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
};

export default ScheduleBooking;