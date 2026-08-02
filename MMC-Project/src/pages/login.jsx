import React, { useState } from "react";
import {
  Eye,
  EyeOff,
  User,
  ArrowLeft,
  Wrench,
  ShieldCheck,
  Clock3,
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "../components/dashboard/Navbar";
import Footer from "../components/dashboard/Footer";
import { loginCustomer, loginProvider } from "../api/mmcServices";

export default function Login() {
  const [role, setRole] = useState("customer");
  const [showPassword, setShowPassword] = useState(false);
  const [countryCode, setCountryCode] = useState("+91");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const navigate = useNavigate();
const handleSubmit = async (e) => {
  e.preventDefault();
  setErrorMsg("");

  if (!phone.trim()) {
    setErrorMsg("Please enter phone number");
    return;
  }

  if (!password.trim()) {
    setErrorMsg("Please enter password");
    return;
  }

  try {
    setLoading(true);

    const data =
      role === "customer"
        ? await loginCustomer({
            phone,
            password: password.trim(),
            countryCode,
          })
        : await loginProvider({
            phone,
            password: password.trim(),
            countryCode,
          });

    console.log("Login response:", data);

    const token =
      data?.content?.token ||
      data?.token ||
      data?.access_token ||
      data?.data?.token ||
      data?.data?.access_token;

    const user =
      data?.content?.user ||
      data?.user ||
      data?.data?.user ||
      data?.customer ||
      data?.provider ||
      null;

    if (!token) {
      setErrorMsg("Token not found");
      return;
    }

    localStorage.setItem("token", token);

    if (user) {
      localStorage.setItem("user", JSON.stringify(user));
    }

    localStorage.setItem("mmc_role", role);

    const zoneId =
      data?.content?.zone_id ||
      data?.zone_id ||
      data?.data?.zone_id;

    if (zoneId) {
      localStorage.setItem("zone_id", zoneId);
    }

    if (role === "customer") {
      navigate("/customer-dashboard", { replace: true });
    } else {
      navigate("/provider-dashboard", { replace: true });
    }
  } catch (error) {
    console.error("Login failed:", error);

    const message =
      error?.response?.data?.message ||
      error?.response?.data?.errors?.[0]?.message ||
      error?.response?.data?.error ||
      "Login failed. Please try again.";

    setErrorMsg(message);
  } finally {
    setLoading(false);
  }
};
  const signupLink =
    role === "customer" ? "/sign-up/customer" : "/sign-up/provider";

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-[#05070b] text-white px-4 pt-[110px] pb-12 flex items-center justify-center overflow-hidden">
        <div className="relative w-full max-w-[1350px] rounded-[32px] overflow-hidden border border-white/10 bg-[#0b0f17] shadow-[0_25px_100px_rgba(0,0,0,0.65)]">
          <div className="absolute -top-32 -left-20 h-72 w-72 rounded-full bg-[#e5bb73]/10 blur-[90px]" />
          <div className="absolute -bottom-28 right-0 h-72 w-72 rounded-full bg-[#e5bb73]/10 blur-[90px]" />

          <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[760px]">
            <div className="relative hidden lg:flex items-end p-10 xl:p-14">
              <img
                src="https://images.unsplash.com/photo-1517524008697-84bbe3c3fd98?auto=format&fit=crop&w=1200&q=80"
                alt="Motor repair workshop"
                className="absolute inset-0 h-full w-full object-cover"
              />

              <div className="absolute inset-0 bg-gradient-to-br from-black/75 via-black/55 to-[#1a1206]/70" />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(229,187,115,0.22),transparent_35%),radial-gradient(circle_at_bottom_right,rgba(229,187,115,0.14),transparent_30%)]" />

              <div className="relative z-10 max-w-[520px]">
                <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#e5bb73]/30 bg-black/30 px-4 py-2 text-sm text-[#f1cf95] backdrop-blur-md">
                  <span className="h-2 w-2 rounded-full bg-[#e5bb73]" />
                  Premium Motor Mechanic Connect
                </div>

                <h2 className="text-4xl xl:text-5xl font-bold leading-tight text-white">
                  Reliable Vehicle Repair,
                  <span className="block text-[#e5bb73]">
                    Trusted Service Experts
                  </span>
                </h2>

                <p className="mt-5 text-base xl:text-lg text-white/75 leading-7">
                  Connect with verified mechanics, workshops, and roadside service
                  professionals through MMC with a premium experience built for speed,
                  trust, and quality.
                </p>

                <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-md">
                    <Wrench className="mb-3 text-[#e5bb73]" size={22} />
                    <h4 className="font-semibold text-white">Expert Repairs</h4>
                    <p className="mt-1 text-sm text-white/60">
                      Skilled mechanics for every vehicle issue.
                    </p>
                  </div>

                  <div className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-md">
                    <ShieldCheck className="mb-3 text-[#e5bb73]" size={22} />
                    <h4 className="font-semibold text-white">Trusted Service</h4>
                    <p className="mt-1 text-sm text-white/60">
                      Verified providers and secure platform flow.
                    </p>
                  </div>

                  <div className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-md">
                    <Clock3 className="mb-3 text-[#e5bb73]" size={22} />
                    <h4 className="font-semibold text-white">Fast Access</h4>
                    <p className="mt-1 text-sm text-white/60">
                      Book services quickly with real-time support.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative flex items-center justify-center px-5 py-10 sm:px-8 md:px-10 lg:px-12">
              <div className="w-full max-w-[560px] rounded-[28px] border border-white/10 bg-[radial-gradient(circle_at_top,rgba(229,187,115,0.12),rgba(11,15,23,0.96)_55%)] p-6 sm:p-8 md:p-10 backdrop-blur-xl shadow-[0_15px_60px_rgba(0,0,0,0.45)]">
                <div className="mb-5 flex justify-start">
                  <button
                    onClick={() => navigate(-1)}
                    className="flex items-center gap-2 text-white/70 hover:text-white transition"
                  >
                    <ArrowLeft size={20} />
                    Back
                  </button>
                </div>

                <div className="mb-8 lg:hidden overflow-hidden rounded-2xl border border-white/10 relative h-[220px]">
                  <img
                    src="https://images.unsplash.com/photo-1517524008697-84bbe3c3fd98?auto=format&fit=crop&w=1200&q=80"
                    alt="Motor repair workshop"
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/20" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <p className="text-[#e5bb73] text-sm font-medium">
                      Welcome to MMC
                    </p>
                    <h3 className="text-xl font-bold text-white">
                      Premium Motor Service Platform
                    </h3>
                  </div>
                </div>

                <div className="mb-8 text-center lg:text-left">
                  <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#e5bb73]">
                    Log In
                  </h1>
                  <p className="mt-3 text-white/60 text-sm sm:text-base md:text-lg">
                    Welcome back, login to continue your journey with MMC
                  </p>
                </div>

                <div className="mb-8">
                  <div className="relative grid grid-cols-2 border-b border-white/20 text-sm sm:text-base md:text-lg">
                    <button
                      type="button"
                      onClick={() => setRole("customer")}
                      className={`pb-3 transition font-medium ${
                        role === "customer" ? "text-[#e5bb73]" : "text-white/50"
                      }`}
                    >
                      Customer
                    </button>

                    <button
                      type="button"
                      onClick={() => setRole("provider")}
                      className={`pb-3 transition font-medium ${
                        role === "provider" ? "text-[#e5bb73]" : "text-white/50"
                      }`}
                    >
                      Service Provider
                    </button>

                    <span
                      className={`absolute bottom-0 h-[2px] w-1/2 bg-[#e5bb73] transition-all duration-300 ${
                        role === "customer" ? "left-0" : "left-1/2"
                      }`}
                    />
                  </div>
                </div>

                <form className="space-y-6" onSubmit={handleSubmit}>
                  <div>
                    <label className="mb-2 block text-sm sm:text-base text-white/80">
                      Phone Number
                    </label>

                    <div className="flex flex-col sm:flex-row gap-3 w-full">
                      <select
                        value={countryCode}
                        onChange={(e) => setCountryCode(e.target.value)}
                        className="h-14 w-full sm:w-[145px] px-3 rounded-xl bg-[#111722] border border-white/10 text-white outline-none"
                      >
                        <option value="+91" className="text-black">🇮🇳 +91</option>
                        <option value="+1" className="text-black">🇺🇸 +1</option>
                        <option value="+44" className="text-black">🇬🇧 +44</option>
                        <option value="+61" className="text-black">🇦🇺 +61</option>
                        <option value="+971" className="text-black">🇦🇪 +971</option>
                      </select>

                      <input
                        type="tel"
                        placeholder="Enter phone number"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value.replace(/\D/g, ""))}
                        className="flex-1 h-14 px-4 rounded-xl border border-white/10 bg-[#111722] text-white outline-none placeholder:text-white/35 focus:border-[#e5bb73]/50"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="mb-2 block text-sm sm:text-base text-white/80">
                      Password
                    </label>

                    <div className="relative">
                      <input
                        type={showPassword ? "text" : "password"}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Enter password"
                        className="h-14 w-full rounded-xl border border-white/10 bg-[#111722] px-4 pr-12 text-white outline-none placeholder:text-white/35 focus:border-[#e5bb73]/50"
                      />

                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-white/60 hover:text-white transition"
                      >
                        {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                      </button>
                    </div>
                  </div>

                  {errorMsg && (
                    <div className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">
                      {errorMsg}
                    </div>
                  )}

                  <div className="flex items-center justify-between gap-3 text-sm">
                    <label className="flex items-center gap-2 text-white/60 cursor-pointer">
                      <input type="checkbox" className="accent-[#e5bb73]" />
                      Remember me
                    </label>

                    <Link
                      to="/forgot-password"
                      className="text-[#e5bb73] hover:underline"
                    >
                      Forgot Password?
                    </Link>
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="h-14 w-full rounded-xl bg-[#e5bb73] text-base md:text-lg font-semibold text-black hover:opacity-90 transition shadow-[0_10px_30px_rgba(229,187,115,0.25)] disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {loading ? "Logging in..." : "Log In"}
                  </button>
                </form>

                <div className="my-8 flex items-center gap-3">
                  <div className="h-px flex-1 bg-white/15" />
                  <span className="text-white/45 text-sm sm:text-base">Or</span>
                  <div className="h-px flex-1 bg-white/15" />
                </div>

                <button className="flex h-14 w-full items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/5 text-white/75 hover:bg-white/10 transition">
                  <User size={20} />
                  Continue As Guest
                </button>

                <p className="mt-6 text-center text-white/60 text-sm sm:text-base">
                  Don’t have an account?{" "}
                  <Link
                    to={signupLink}
                    className="text-[#e5bb73] hover:underline font-medium"
                  >
                    Sign Up
                  </Link>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}