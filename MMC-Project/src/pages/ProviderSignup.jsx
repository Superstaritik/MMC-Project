import React, { useState, useRef } from "react";
import {
  Eye,
  EyeOff,
  ArrowLeft,
  Wrench,
  ShieldCheck,
  Clock3,
  X,
  ChevronDown,
  ChevronRight,
} from "lucide-react";
import { useNavigate, Link } from "react-router-dom";
import Navbar from "../components/dashboard/Navbar";
import Footer from "../components/dashboard/Footer";
import { registerProviderStep1 } from "../api/mmcServices";
import {
  providerCategory,
  categoryServiceProvider,
} from "../api/mmcServices";

const STATIC_ZONE_ID = "325778a8-53bd-4de5-a6bb-826f62edf603";
const STATIC_LATITUDE = "23.8103";
const STATIC_LONGITUDE = "90.4125";

const serviceCategories = [
  {
    id: "smart-repair",
    label: "Smart Repair Services",
    type: "checkbox",
    options: [
      "Scratch Removal",
      "Dent Repair",
      "Bumper Repair",
      "Paint Touch Up",
    ],
  },
  {
    id: "tyre-services",
    label: "Tyre Services",
    type: "checkbox",
    options: [
      "Tyre Replacement",
      "Wheel Balancing",
      "Puncture Repair",
      "Alignment",
    ],
  },
  {
    id: "chauffeur",
    label: "Chauffeur Services",
    type: "radio",
    options: ["Personal Driver", "Corporate Driver", "Event Driver"],
  },
  {
    id: "valet",
    label: "Valet / Detailing",
    type: "checkbox",
    options: [
      "Interior Cleaning",
      "Exterior Wash",
      "Full Detailing",
      "Polishing",
    ],
  },
];

const ProviderSignup = () => {
  const navigate = useNavigate();
  const inputsRef = useRef([]);

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phoneNumber: "",
    password: "",
    confirmPassword: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showMatchPassword, setShowMatchPassword] = useState(false);
  const [debugOtp, setDebugOtp] = useState("");
  const [showOtpPopup, setShowOtpPopup] = useState(false);
  const [showServicePopup, setShowServicePopup] = useState(false);

  const [otp, setOtp] = useState(["", "", "", ""]);
  const [loading, setLoading] = useState(false);
  const [resendLoading, setResendLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [otpMsg, setOtpMsg] = useState("");

  const [showServiceDropdown, setShowServiceDropdown] = useState(false);
  const [selectedServiceType, setSelectedServiceType] = useState("");
  const [openCategory, setOpenCategory] = useState("");
  const [selectedServices, setSelectedServices] = useState([]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "phoneNumber") {
      setFormData((prev) => ({
        ...prev,
        [name]: value.replace(/\D/g, "").slice(0, 10),
      }));
      return;
    }

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const maskPhone = (num) => {
    if (!num) return "";
    const visible = num.slice(-3);
    const masked = num.slice(0, -3).replace(/\d/g, "X");
    return masked + visible;
  };

 const handleSubmit = async (e) => {
  e.preventDefault();
  setErrorMsg("");
  setOtpMsg("");
  setDebugOtp("");

  if (
    !formData.firstName ||
    !formData.lastName ||
    !formData.email ||
    !formData.phoneNumber ||
    !formData.password ||
    !formData.confirmPassword
  ) {
    setErrorMsg("Please fill all fields");
    return;
  }

  if (formData.phoneNumber.length !== 10) {
    setErrorMsg("Please enter a valid 10-digit phone number");
    return;
  }

  if (formData.password !== formData.confirmPassword) {
    setErrorMsg("Password and Confirm Password do not match");
    return;
  }

  try {
    setLoading(true);

    const registerRes = await registerProviderStep1({
      first_name: formData.firstName,
      last_name: formData.lastName,
      email: formData.email,
      phone: `+91${formData.phoneNumber}`,
      password: formData.password,
      confirm_password: formData.confirmPassword,
      zone_id: STATIC_ZONE_ID,
      latitude: STATIC_LATITUDE,
      longitude: STATIC_LONGITUDE,
    });

    console.log("Provider registration step 1 response:", registerRes);

    setDebugOtp(
      String(
        registerRes?.content?.otp ||
          registerRes?.otp ||
          registerRes?.data?.otp ||
          ""
      )
    );

    setOtpMsg(
      registerRes?.message || "Provider registration step 1 completed"
    );

    setShowOtpPopup(true);
    setOtp(["", "", "", ""]);

    setTimeout(() => {
      inputsRef.current[0]?.focus();
    }, 100);
  } catch (error) {
    console.error("Provider registration failed:", error);

    const message =
      error?.response?.data?.message ||
      error?.response?.data?.errors?.[0]?.message ||
      error?.response?.data?.error ||
      "Something went wrong. Please try again.";

    setErrorMsg(message);
  } finally {
    setLoading(false);
  }
};

  const handleOtpChange = (value, index) => {
    if (!/^\d?$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    if (value && index < otp.length - 1) {
      inputsRef.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputsRef.current[index - 1]?.focus();
    }
  };

const handleResendCode = async () => {
  try {
    setResendLoading(true);
    setOtpMsg("");

    const resendRes = await registerProviderStep1({
      first_name: formData.firstName,
      last_name: formData.lastName,
      email: formData.email,
      phone: `+91${formData.phoneNumber}`,
      password: formData.password,
      confirm_password: formData.confirmPassword,
      zone_id: STATIC_ZONE_ID,
      latitude: STATIC_LATITUDE,
      longitude: STATIC_LONGITUDE,
    });

    setDebugOtp(
      String(
        resendRes?.content?.otp ||
          resendRes?.otp ||
          resendRes?.data?.otp ||
          ""
      )
    );

    setOtpMsg(resendRes?.message || "OTP resent successfully");
    setOtp(["", "", "", ""]);

    setTimeout(() => {
      inputsRef.current[0]?.focus();
    }, 100);
  } catch (error) {
    const message =
      error?.response?.data?.message ||
      error?.response?.data?.errors?.[0]?.message ||
      error?.response?.data?.error ||
      "Failed to resend OTP";

    setOtpMsg(message);
  } finally {
    setResendLoading(false);
  }
};

  const isOtpFilled = otp.every((digit) => digit !== "");

  const handleOtpContinue = () => {
    if (!isOtpFilled) return;
    setShowOtpPopup(false);
    setShowServicePopup(true);
  };

  const toggleCheckboxService = (value) => {
    setSelectedServices((prev) =>
      prev.includes(value)
        ? prev.filter((item) => item !== value)
        : [...prev, value]
    );
  };

  const handleRadioService = (value) => {
    setSelectedServices([value]);
  };

  const handleServiceContinue = () => {
    const providerData = {
      role: "provider",
      name: `${formData.firstName} ${formData.lastName}`,
      email: formData.email,
      phone: `+91${formData.phoneNumber}`,
      zone_id: STATIC_ZONE_ID,
      latitude: STATIC_LATITUDE,
      longitude: STATIC_LONGITUDE,
      selectedServiceType,
      selectedServices,
    };

    console.log("Provider Full Data:", providerData);

    localStorage.setItem("provider_signup_data", JSON.stringify(providerData));

    setShowServicePopup(false);

    navigate("/provider/setup-profile", {
      state: providerData,
    });
  };

  const isServiceContinueDisabled =
    !selectedServiceType || selectedServices.length === 0;

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-[#05070b] text-white px-4 pt-[110px] pb-12 flex items-center justify-center overflow-hidden">
        <div className="relative w-full max-w-[1380px] rounded-[32px] overflow-hidden border border-white/10 bg-[#0b0f17] shadow-[0_25px_100px_rgba(0,0,0,0.65)]">
          <div className="absolute -top-28 -left-24 h-72 w-72 rounded-full bg-[#e5bb73]/10 blur-[90px]" />
          <div className="absolute -bottom-24 right-0 h-72 w-72 rounded-full bg-[#e5bb73]/10 blur-[90px]" />

          <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[820px]">
            <div className="relative hidden lg:flex items-end p-10 xl:p-14">
              <img
                src="https://images.unsplash.com/photo-1613214149922-f1809c99b414?auto=format&fit=crop&w=1200&q=80"
                alt="Provider signup"
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-br from-black/80 via-black/55 to-[#1a1206]/75" />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(229,187,115,0.24),transparent_35%),radial-gradient(circle_at_bottom_right,rgba(229,187,115,0.14),transparent_30%)]" />

              <div className="relative z-10 max-w-[520px]">
                <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#e5bb73]/30 bg-black/30 px-4 py-2 text-sm text-[#f1cf95] backdrop-blur-md">
                  <span className="h-2 w-2 rounded-full bg-[#e5bb73]" />
                  Join as Provider
                </div>

                <h2 className="text-4xl xl:text-5xl font-bold leading-tight text-white">
                  Sign Up as a Provider
                  <span className="block text-[#e5bb73]">
                    Grow Your Service Business
                  </span>
                </h2>

                <p className="mt-5 text-base xl:text-lg text-white/75 leading-7">
                  Create your provider account to receive service requests,
                  manage jobs and grow your workshop or repair business with MMC.
                </p>

                <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-md">
                    <Wrench className="mb-3 text-[#e5bb73]" size={22} />
                    <h4 className="font-semibold text-white">New Jobs</h4>
                    <p className="mt-1 text-sm text-white/60">
                      Receive customer requests easily.
                    </p>
                  </div>

                  <div className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-md">
                    <ShieldCheck className="mb-3 text-[#e5bb73]" size={22} />
                    <h4 className="font-semibold text-white">Verified Access</h4>
                    <p className="mt-1 text-sm text-white/60">
                      Secure onboarding for providers.
                    </p>
                  </div>

                  <div className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-md">
                    <Clock3 className="mb-3 text-[#e5bb73]" size={22} />
                    <h4 className="font-semibold text-white">Fast Management</h4>
                    <p className="mt-1 text-sm text-white/60">
                      Handle quotes and bookings fast.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative flex items-center justify-center px-5 py-10 sm:px-8 md:px-10 lg:px-12">
              <form
                onSubmit={handleSubmit}
                className="w-full max-w-[590px] rounded-[28px] border border-white/10 bg-[radial-gradient(circle_at_top,rgba(229,187,115,0.12),rgba(11,15,23,0.96)_55%)] p-6 sm:p-8 md:p-10 backdrop-blur-xl shadow-[0_15px_60px_rgba(0,0,0,0.45)]"
              >
                <div className="mb-5">
                  <button
                    type="button"
                    onClick={() => navigate(-1)}
                    className="flex items-center gap-2 text-white/70 hover:text-white transition"
                  >
                    <ArrowLeft size={20} />
                    Back
                  </button>
                </div>

                <div className="mb-8 text-center lg:text-left">
                  <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#e5bb73]">
                    Sign Up as a Provider
                  </h1>
                  <p className="mt-3 text-white/60 text-sm sm:text-base md:text-lg">
                    Create your provider account and continue with MMC
                  </p>
                </div>

                <div className="space-y-5">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <input
                      type="text"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleChange}
                      placeholder="First name"
                      className="h-14 w-full rounded-xl border border-white/10 bg-[#111722] px-4 text-white outline-none placeholder:text-white/35"
                    />
                    <input
                      type="text"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleChange}
                      placeholder="Last name"
                      className="h-14 w-full rounded-xl border border-white/10 bg-[#111722] px-4 text-white outline-none placeholder:text-white/35"
                    />
                  </div>

                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter your email"
                    className="h-14 w-full rounded-xl border border-white/10 bg-[#111722] px-4 text-white outline-none placeholder:text-white/35"
                  />

                  <div className="flex gap-3">
                    <div className="h-14 w-[110px] rounded-xl border border-white/10 bg-[#111722] flex items-center justify-center text-white">
                      +91
                    </div>
                    <input
                      type="tel"
                      name="phoneNumber"
                      value={formData.phoneNumber}
                      onChange={handleChange}
                      placeholder="Enter your phone number"
                      className="h-14 flex-1 rounded-xl border border-white/10 bg-[#111722] px-4 text-white outline-none placeholder:text-white/35"
                    />
                  </div>

                

                  <div className="relative">
                    <input
                      type={showPassword ? "text" : "password"}
                      name="password"
                      value={formData.password}
                      onChange={handleChange}
                      placeholder="Enter password"
                      className="h-14 w-full rounded-xl border border-white/10 bg-[#111722] px-4 pr-12 text-white outline-none placeholder:text-white/35"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-white/60"
                    >
                      {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                    </button>
                  </div>

                  <div className="relative">
                    <input
                      type={showMatchPassword ? "text" : "password"}
                      name="confirmPassword"
                      value={formData.confirmPassword}
                      onChange={handleChange}
                      placeholder="Confirm password"
                      className="h-14 w-full rounded-xl border border-white/10 bg-[#111722] px-4 pr-12 text-white outline-none placeholder:text-white/35"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setShowMatchPassword(!showMatchPassword)
                      }
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-white/60"
                    >
                      {showMatchPassword ? (
                        <EyeOff size={20} />
                      ) : (
                        <Eye size={20} />
                      )}
                    </button>
                  </div>

                  {errorMsg && (
                    <div className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">
                      {errorMsg}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={loading}
                    className="mt-2 h-14 w-full rounded-xl bg-[#e5bb73] font-semibold text-black hover:opacity-90 transition shadow-[0_10px_30px_rgba(229,187,115,0.25)] disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {loading ? "Creating account..." : "Continue"}
                  </button>

                  <p className="text-center text-white/60">
                    Already have an account?{" "}
                    <Link
                      to="/login"
                      className="text-[#e5bb73] hover:underline font-medium"
                    >
                      Log In
                    </Link>
                  </p>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>

           {showOtpPopup && (
        <div className="fixed inset-0 z-[999] flex items-center justify-center bg-black/70 backdrop-blur-sm px-4">
          <div className="relative w-full max-w-lg rounded-[28px] border border-white/10 bg-[radial-gradient(circle_at_top,rgba(229,187,115,0.14),rgba(11,15,23,0.98)_60%)] p-6 sm:p-8 shadow-[0_20px_80px_rgba(0,0,0,0.65)]">
            <button
              type="button"
              onClick={() => setShowOtpPopup(false)}
              className="absolute right-4 top-4 text-white/60 hover:text-white"
            >
              <X size={22} />
            </button>

            <h1 className="text-2xl sm:text-3xl font-bold mb-4 text-center text-[#e5bb73]">
              Verify Provider Account
            </h1>

            <p className="text-center text-white/60 mb-3 leading-7">
              We've sent a 4-digit verification code to{" "}
              <span className="text-[#e5bb73] font-medium">
                {maskPhone(`+91${formData.phoneNumber}`)}
              </span>
            </p>

            {otpMsg && (
              <p className="text-center text-sm text-[#e5bb73] mb-4">
                {otpMsg}
              </p>
            )}
           {debugOtp && (
  <div className="mb-4 rounded-xl border border-[#e5bb73]/30 bg-[#e5bb73]/10 px-4 py-3 text-center">
    <p className="text-xs uppercase tracking-wider text-white/60">
      Test OTP
    </p>
    <p className="mt-1 text-2xl font-bold tracking-[0.35em] text-[#e5bb73]">
      {debugOtp}
    </p>
  </div>
)}

            <div className="flex justify-center gap-3 mb-6">
              {otp.map((digit, i) => (
                <input
                  key={i}
                  ref={(el) => (inputsRef.current[i] = el)}
                  value={digit}
                  onChange={(e) => handleOtpChange(e.target.value, i)}
                  onKeyDown={(e) => handleKeyDown(e, i)}
                  maxLength={1}
                  className="w-12 h-14 sm:w-14 sm:h-16 text-center text-xl rounded-xl bg-[#111722] border border-white/15 outline-none text-white focus:border-[#e5bb73]/60"
                />
              ))}
            </div>

            <p className="text-center text-white/60 text-sm">
              Didn’t receive the code?{" "}
              <button
                type="button"
                onClick={handleResendCode}
                disabled={resendLoading}
                className="text-[#e5bb73] hover:underline disabled:opacity-60"
              >
                {resendLoading ? "Resending..." : "Resend code"}
              </button>
            </p>

            <button
              type="button"
              disabled={!isOtpFilled}
              onClick={handleOtpContinue}
              className={`h-14 mt-10 w-full rounded-xl text-lg font-semibold transition ${
                isOtpFilled
                  ? "bg-[#e5bb73] text-black hover:opacity-90"
                  : "bg-gray-500/60 text-white cursor-not-allowed"
              }`}
            >
              Continue
            </button>
          </div>
        </div>
      )}

      {showServicePopup && (
        <div className="fixed inset-0 z-[1000] flex items-center justify-center bg-black/75 backdrop-blur-sm px-4 py-6">
          <div className="relative w-full max-w-[430px] rounded-[30px] border border-white/10 bg-[radial-gradient(circle_at_top,rgba(229,187,115,0.18),rgba(11,15,23,0.98)_60%)] p-5 sm:p-6 shadow-[0_20px_80px_rgba(0,0,0,0.6)] max-h-[90vh] overflow-y-auto">
            <button
              type="button"
              onClick={() => setShowServicePopup(false)}
              className="absolute right-4 top-4 text-white/60 hover:text-white"
            >
              <X size={22} />
            </button>

            <button
              type="button"
              onClick={() => {
                setShowServicePopup(false);
                setShowOtpPopup(true);
              }}
              className="mb-4 flex items-center gap-2 text-white/70 hover:text-white transition"
            >
              <ArrowLeft size={18} />
            </button>

            <div className="text-center mb-6">
              <h1 className="text-[22px] sm:text-[24px] font-bold text-[#e5bb73]">
                Service Selection
              </h1>
              <p className="mt-2 text-xs sm:text-sm text-white/50 leading-6">
                Tell us what services you’d like to offer to
                <br />
                customers.
              </p>
            </div>

            <div className="mb-4">
              <label className="mb-2 block text-xs text-white/70">
                Select Category
              </label>

              <button
                type="button"
                onClick={() => setShowServiceDropdown(!showServiceDropdown)}
                className="flex h-12 w-full items-center justify-between rounded-lg border border-white/20 bg-[#111722] px-4 text-left text-sm text-white"
              >
                <span>{selectedServiceType || "Choose category"}</span>
                <ChevronDown
                  size={18}
                  className={`transition ${
                    showServiceDropdown ? "rotate-180" : ""
                  }`}
                />
              </button>

              {showServiceDropdown && (
                <div className="mt-2 overflow-hidden rounded-lg border border-white/15 bg-[#111722]">
                  {serviceCategories.map((category) => (
                    <button
                      key={category.id}
                      type="button"
                      onClick={() => {
                        setSelectedServiceType(category.label);
                        setOpenCategory(category.id);
                        setShowServiceDropdown(false);
                        setSelectedServices([]);
                      }}
                      className={`w-full px-4 py-3 text-left text-sm transition ${
                        selectedServiceType === category.label
                          ? "bg-[#e5bb73] text-black"
                          : "text-white hover:bg-white/5"
                      }`}
                    >
                      {category.label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {openCategory && (
              <div className="mb-6 overflow-hidden rounded-lg border border-[#e5bb73]/30 bg-[#151923]">
                <div className="flex items-center justify-between bg-[#e5bb73] px-4 py-3 text-sm font-semibold text-black">
                  <span>
                    {
                      serviceCategories.find((item) => item.id === openCategory)
                        ?.label
                    }
                  </span>
                  <ChevronRight size={16} />
                </div>

                <div className="space-y-3 px-4 py-4">
                  {serviceCategories
                    .find((item) => item.id === openCategory)
                    ?.options.map((item) => {
                      const currentCategory = serviceCategories.find(
                        (cat) => cat.id === openCategory
                      );

                      return (
                        <label
                          key={item}
                          className="flex items-center gap-3 text-sm text-white/85 cursor-pointer"
                        >
                          <input
                            type={currentCategory?.type}
                            name={currentCategory?.id}
                            checked={selectedServices.includes(item)}
                            onChange={() =>
                              currentCategory?.type === "radio"
                                ? handleRadioService(item)
                                : toggleCheckboxService(item)
                            }
                            className="h-4 w-4 accent-[#e5bb73]"
                          />
                          <span>{item}</span>
                        </label>
                      );
                    })}
                </div>
              </div>
            )}

            <button
              type="button"
              disabled={isServiceContinueDisabled}
              onClick={handleServiceContinue}
              className={`h-12 w-full rounded-lg text-sm font-semibold transition ${
                isServiceContinueDisabled
                  ? "cursor-not-allowed bg-gray-500/50 text-white"
                  : "bg-[#e5bb73] text-black hover:opacity-90"
              }`}
            >
              Continue
            </button>
          </div>
        </div>
      )}

      <Footer />
    </>
  );
};

export default ProviderSignup;