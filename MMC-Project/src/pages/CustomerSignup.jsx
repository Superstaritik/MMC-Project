import React, { useState, useRef } from "react";
import {
  Eye,
  EyeOff,
  ArrowLeft,
  Wrench,
  ShieldCheck,
  CarFront,
  X,
} from "lucide-react";
import { useNavigate, Link } from "react-router-dom";
import Navbar from "../components/dashboard/Navbar";
import Footer from "../components/dashboard/Footer";
import { registerCustomer, sendOtp, verifyOtp } from "../api/mmcServices";

const CustomerSignup = () => {
  const navigate = useNavigate();
  const inputsRef = useRef([]);
  const [debugOtp, setDebugOtp] = useState("");

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phoneNumber: "",
    password: "",
    confirmPassword: "",
    gender: "male",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showMatchPassword, setShowMatchPassword] = useState(false);
  const [showOtpPopup, setShowOtpPopup] = useState(false);
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [loading, setLoading] = useState(false);
  const [resendLoading, setResendLoading] = useState(false);
  const [verifyLoading, setVerifyLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [otpMsg, setOtpMsg] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "phoneNumber") {
      setFormData((prev) => ({
        ...prev,
        [name]: value.replace(/\D/g, ""),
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

    if (
      !formData.firstName ||
      !formData.lastName ||
      !formData.email ||
      !formData.phoneNumber ||
      !formData.password ||
      !formData.confirmPassword ||
      !formData.gender
    ) {
      setErrorMsg("Please fill all fields");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setErrorMsg("Password and Confirm Password do not match");
      return;
    }

    try {
      setLoading(true);

      const registerRes = await registerCustomer({
        firstName: formData.firstName,
        lastName: formData.lastName,
        email: formData.email,
        phoneNumber: formData.phoneNumber,
        password: formData.password,
        confirmPassword: formData.confirmPassword,
        gender: formData.gender,
        countryCode: "+91",
      });

      console.log("Registration response:", registerRes);

      const otpRes = await sendOtp({
        phone: formData.phoneNumber,
        countryCode: "+91",
      });

      console.log("Send OTP response:", otpRes);

      setDebugOtp(String(otpRes?.content?.otp || ""));
      setShowOtpPopup(true);
      setOtp(["", "", "", "", "", ""]);
      setOtpMsg(otpRes?.message || "OTP sent successfully");

      setTimeout(() => {
        inputsRef.current[0]?.focus();
      }, 100);
    } catch (error) {
      console.error("Registration / OTP failed:", error);
      console.log("Status:", error?.response?.status);
      console.log("Response:", error?.response?.data);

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

      const res = await sendOtp({
        phone: formData.phoneNumber,
        countryCode: "+91",
      });

      console.log("Resend OTP response:", res);
      setOtpMsg(res?.message || "OTP resent successfully");
      setOtp(["", "", "", "", "", ""]);

      setDebugOtp(String(res?.content?.otp || ""));
      setTimeout(() => {
        inputsRef.current[0]?.focus();
      }, 100);
    } catch (error) {
      console.error("Resend OTP failed:", error);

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

  const handleVerifyOtp = async () => {
  const enteredOtp = otp.join("");

  if (enteredOtp.length !== 6) {
    setOtpMsg("Please enter 6-digit OTP");
    return;
  }

  try {
    setVerifyLoading(true);
    setOtpMsg("");

    const res = await verifyOtp({
      phone: formData.phoneNumber,
      otp: enteredOtp,
      countryCode: "+91",
    });

    console.log("Verify OTP response:", res);

    const token =
      res?.content?.token ||
      res?.token ||
      res?.access_token ||
      res?.data?.token ||
      res?.data?.access_token;

    const signupData = {
      role: "customer",
      isProfileSetupDone: false,
      name: `${formData.firstName} ${formData.lastName}`,
      email: formData.email,
      phone: "+91" + formData.phoneNumber,
    };

    if (token) {
      localStorage.setItem("mmc_token", token);
      localStorage.setItem("token", token);
    }

  localStorage.setItem("mmc_user", JSON.stringify(signupData));
localStorage.setItem("user", JSON.stringify(signupData));
localStorage.setItem("signup_setup_data", JSON.stringify(signupData));

    setShowOtpPopup(false);

    navigate("/setup-profile", {
      replace: true,
      state: signupData,
    });
  } catch (error) {
    console.error("Verify OTP failed:", error);

    const message =
      error?.response?.data?.message ||
      error?.response?.data?.errors?.[0]?.message ||
      error?.response?.data?.error ||
      "Invalid OTP. Please try again.";

    setOtpMsg(message);
  } finally {
    setVerifyLoading(false);
  }
};

  const isOtpFilled = otp.every((digit) => digit !== "");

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
                src="https://images.unsplash.com/photo-1486006920555-c77dcf18193c?auto=format&fit=crop&w=1200&q=80"
                alt="Customer signup"
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-br from-black/80 via-black/55 to-[#1a1206]/75" />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(229,187,115,0.24),transparent_35%),radial-gradient(circle_at_bottom_right,rgba(229,187,115,0.14),transparent_30%)]" />

              <div className="relative z-10 max-w-[520px]">
                <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#e5bb73]/30 bg-black/30 px-4 py-2 text-sm text-[#f1cf95] backdrop-blur-md">
                  <span className="h-2 w-2 rounded-full bg-[#e5bb73]" />
                  Join as Customer
                </div>

                <h2 className="text-4xl xl:text-5xl font-bold leading-tight text-white">
                  Sign Up as a Customer
                  <span className="block text-[#e5bb73]">
                    Book Better Vehicle Services
                  </span>
                </h2>

                <p className="mt-5 text-base xl:text-lg text-white/75 leading-7">
                  Create your customer account to access trusted repair services,
                  roadside support and smooth booking on MMC.
                </p>

                <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-md">
                    <Wrench className="mb-3 text-[#e5bb73]" size={22} />
                    <h4 className="font-semibold text-white">Easy Booking</h4>
                    <p className="mt-1 text-sm text-white/60">
                      Book repair services fast.
                    </p>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-md">
                    <ShieldCheck className="mb-3 text-[#e5bb73]" size={22} />
                    <h4 className="font-semibold text-white">Secure Access</h4>
                    <p className="mt-1 text-sm text-white/60">
                      Protected user account flow.
                    </p>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-md">
                    <CarFront className="mb-3 text-[#e5bb73]" size={22} />
                    <h4 className="font-semibold text-white">Vehicle Support</h4>
                    <p className="mt-1 text-sm text-white/60">
                      Manage your vehicle needs.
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
                    Sign Up as a Customer
                  </h1>
                  <p className="mt-3 text-white/60 text-sm sm:text-base md:text-lg">
                    Create your customer account and continue with MMC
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

                  <div>
                    <label className="mb-3 block text-sm sm:text-base text-white/80">
                      Gender
                    </label>
                    <div className="grid grid-cols-2 gap-3">
                      <button
                        type="button"
                        onClick={() =>
                          setFormData((prev) => ({ ...prev, gender: "male" }))
                        }
                        className={`h-12 rounded-xl border transition ${
                          formData.gender === "male"
                            ? "border-[#e5bb73] bg-[#e5bb73]/15 text-[#e5bb73]"
                            : "border-white/10 bg-[#111722] text-white/70"
                        }`}
                      >
                        Male
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setFormData((prev) => ({ ...prev, gender: "female" }))
                        }
                        className={`h-12 rounded-xl border transition ${
                          formData.gender === "female"
                            ? "border-[#e5bb73] bg-[#e5bb73]/15 text-[#e5bb73]"
                            : "border-white/10 bg-[#111722] text-white/70"
                        }`}
                      >
                        Female
                      </button>
                    </div>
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
                      onClick={() => setShowMatchPassword(!showMatchPassword)}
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
              Verify Customer Account
            </h1>

            <p className="text-center text-white/60 mb-3 leading-7">
              We've sent a 6-digit verification code to{" "}
              <span className="text-[#e5bb73] font-medium">
                {maskPhone("+91" + formData.phoneNumber)}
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
              disabled={!isOtpFilled || verifyLoading}
              onClick={handleVerifyOtp}
              className={`h-14 mt-10 w-full rounded-xl text-lg font-semibold transition ${
                isOtpFilled
                  ? "bg-[#e5bb73] text-black hover:opacity-90"
                  : "bg-gray-500/60 text-white cursor-not-allowed"
              }`}
            >
              {verifyLoading ? "Verifying..." : "Continue"}
            </button>
          </div>
        </div>
      )}

      <Footer />
    </>
  );
};

export default CustomerSignup;