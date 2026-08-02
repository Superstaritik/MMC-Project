import React, { useState } from "react";
import {
  ImagePlus,
  ArrowLeft,
  CarFront,
  BadgeInfo,
  CalendarRange,
  Hash,
  ShieldCheck,
  Wrench,
  Gauge,
} from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";
import Footer from "../../components/dashboard/Footer";
import Navbar from "../../components/dashboard/Navbar";
import { updateProfile } from "../../api/mmcServices";

const CarDetail = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const setupData =
    location.state ||
    JSON.parse(localStorage.getItem("customer_car_setup")) ||
    JSON.parse(localStorage.getItem("customer_profile_setup")) ||
    {};

  const [formData, setFormData] = useState({
    brand: "",
    model: "",
    year: "",
    registration: "",
    image: null,
  });

  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);

  const fullName = setupData?.name || "";
  const email = setupData?.email || "";
  const phone = setupData?.phone || "";
  const profileImage = setupData?.profileImage || null;

  const firstName = fullName.trim().split(" ").slice(0, 1).join(" ");
  const lastName = fullName.trim().split(" ").slice(1).join(" ");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleImage = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData((prev) => ({
        ...prev,
        image: file,
      }));
      setPreview(URL.createObjectURL(file));
    }
  };
const handleSubmit = async (e) => {
  e.preventDefault();

  const currentToken =
    localStorage.getItem("mmc_token") || localStorage.getItem("token");



  if (!currentToken) {
    alert("Token not found. Please verify OTP again.");
    return;
  }

  try {
    setLoading(true);

    const res = await updateProfile({
      firstName,
      lastName,
      email,
      phone: String(phone).replace(/^\+91/, ""),
      carBrand: formData.brand,
      carModel: formData.model,
      manufactureYear: formData.year,
      registrationNumber: formData.registration,
      profileImage,
      carImage: formData.image,
    });

    console.log("Profile update response:", res);

    localStorage.setItem(
      "customer_full_profile",
      JSON.stringify({
        ...setupData,
        carBrand: formData.brand,
        carModel: formData.model,
        manufactureYear: formData.year,
        registrationNumber: formData.registration,
      })
    );

    navigate("/customer-dashboard");
  } catch (error) {
    console.error("Profile update failed:", error);
    console.log("Status:", error?.response?.status);
    console.log("Response:", error?.response?.data);
    alert(
      error?.response?.data?.message || "Profile update failed. Please try again."
    );
  } finally {
    setLoading(false);
  }
};

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-[#05070b] px-4 pt-[110px] pb-12 text-white flex items-center justify-center overflow-hidden">
        <div className="relative w-full max-w-[1380px] rounded-[32px] overflow-hidden border border-white/10 bg-[#0b0f17] shadow-[0_25px_100px_rgba(0,0,0,0.65)]">
          <div className="absolute -top-28 -left-24 h-72 w-72 rounded-full bg-[#e5bb73]/10 blur-[90px]" />
          <div className="absolute -bottom-24 right-0 h-72 w-72 rounded-full bg-[#e5bb73]/10 blur-[90px]" />

          <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[820px]">
            <div className="relative hidden lg:flex items-end p-10 xl:p-14">
              <img
                src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=80"
                alt="Premium car details"
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-br from-black/80 via-black/55 to-[#1a1206]/75" />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(229,187,115,0.22),transparent_35%),radial-gradient(circle_at_bottom_right,rgba(229,187,115,0.14),transparent_30%)]" />

              <div className="relative z-10 max-w-[520px]">
                <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#e5bb73]/30 bg-black/30 px-4 py-2 text-sm text-[#f1cf95] backdrop-blur-md">
                  <span className="h-2 w-2 rounded-full bg-[#e5bb73]" />
                  Add Your Vehicle Information
                </div>

                <h2 className="text-4xl xl:text-5xl font-bold leading-tight text-white">
                  Tell Us About Your Car
                  <span className="block text-[#e5bb73]">
                    For Smarter Service Recommendations
                  </span>
                </h2>
              </div>
            </div>

            <div className="relative flex items-center justify-center px-5 py-10 sm:px-8 md:px-10 lg:px-12">
              <form
                onSubmit={handleSubmit}
                className="w-full max-w-[590px] rounded-[28px] border border-white/10 bg-[radial-gradient(circle_at_top,rgba(229,187,115,0.12),rgba(11,15,23,0.96)_55%)] p-6 sm:p-8 md:p-10 backdrop-blur-xl shadow-[0_15px_60px_rgba(0,0,0,0.45)] space-y-5"
              >
                <div className="mb-2">
                  <button
                    type="button"
                    onClick={() => navigate(-1)}
                    className="flex items-center gap-2 text-white/70 hover:text-white transition"
                  >
                    <ArrowLeft size={20} />
                    Back
                  </button>
                </div>

                <div className="text-center lg:text-left">
                  <h1 className="mb-3 text-3xl sm:text-4xl md:text-5xl font-bold text-[#e5bb73]">
                    Add Your Car Details
                  </h1>
                  <p className="text-sm sm:text-base md:text-lg text-white/60">
                    Helps us tailor services to your car&apos;s make and model.
                  </p>
                </div>

                <div>
                  <label className="mb-2 block text-sm sm:text-base text-white/80">
                    Car Brand
                  </label>
                  <div className="relative">
                    <BadgeInfo
                      size={18}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-[#e5bb73]/80"
                    />
                    <input
                      type="text"
                      name="brand"
                      value={formData.brand}
                      onChange={handleChange}
                      placeholder='Eg "Toyota"'
                      className="h-14 w-full rounded-xl border border-white/10 bg-[#111722] pl-11 pr-4 text-white outline-none placeholder:text-white/35 focus:border-[#e5bb73]/50"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-2 block text-sm sm:text-base text-white/80">
                    Car Model
                  </label>
                  <div className="relative">
                    <CarFront
                      size={18}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-[#e5bb73]/80"
                    />
                    <input
                      type="text"
                      name="model"
                      value={formData.model}
                      onChange={handleChange}
                      placeholder='Eg "Camry"'
                      className="h-14 w-full rounded-xl border border-white/10 bg-[#111722] pl-11 pr-4 text-white outline-none placeholder:text-white/35 focus:border-[#e5bb73]/50"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-2 block text-sm sm:text-base text-white/80">
                    Manufacture Year
                  </label>
                  <div className="relative">
                    <CalendarRange
                      size={18}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-[#e5bb73]/80"
                    />
                    <input
                      type="number"
                      name="year"
                      value={formData.year}
                      onChange={handleChange}
                      placeholder="Eg 2022"
                      className="h-14 w-full rounded-xl border border-white/10 bg-[#111722] pl-11 pr-4 text-white outline-none placeholder:text-white/35 focus:border-[#e5bb73]/50"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-2 block text-sm sm:text-base text-white/80">
                    Registration Number
                  </label>
                  <div className="relative">
                    <Hash
                      size={18}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-[#e5bb73]/80"
                    />
                    <input
                      type="text"
                      name="registration"
                      value={formData.registration}
                      onChange={handleChange}
                      placeholder='Eg "ABC-1234"'
                      className="h-14 w-full rounded-xl border border-white/10 bg-[#111722] pl-11 pr-4 text-white outline-none placeholder:text-white/35 focus:border-[#e5bb73]/50"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-3 block text-sm sm:text-base text-white/80">
                    Upload Car Image <span className="text-white/40">(Optional)</span>
                  </label>

                  <label className="group relative flex h-44 w-full cursor-pointer items-center justify-center overflow-hidden rounded-2xl border border-white/15 bg-[#111722] transition hover:border-[#e5bb73]/40">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImage}
                      className="hidden"
                    />

                    {preview ? (
                      <img
                        src={preview}
                        alt="Car Preview"
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="flex flex-col items-center justify-center text-white/60">
                        <ImagePlus size={38} strokeWidth={1.8} />
                        <p className="mt-2 text-sm">Tap to upload car image</p>
                        <Gauge size={18} className="mt-2 text-[#e5bb73]/80" />
                      </div>
                    )}
                  </label>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="h-14 w-full rounded-xl bg-[#e5bb73] font-semibold text-black transition hover:opacity-90 shadow-[0_10px_30px_rgba(229,187,115,0.25)] disabled:opacity-60"
                >
                  {loading ? "Saving..." : "Continue"}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
};

export default CarDetail;