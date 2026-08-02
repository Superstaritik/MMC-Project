import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Camera,
  MapPin,
  UserCircle2,
  Mail,
  Phone,
  BadgeCheck,
} from "lucide-react";
import Navbar from "../../components/dashboard/Navbar";
import Footer from "../../components/dashboard/Footer";

const SetupProfile = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const signupData =
    location.state ||
    JSON.parse(localStorage.getItem("signup_setup_data")) ||
    {};

  const { name = "", email = "", phone = "" } = signupData;

  const [preview, setPreview] = useState(null);
  const [profileImageFile, setProfileImageFile] = useState(null);
  const [postcode, setPostcode] = useState("");

  const handleImage = (e) => {
    const file = e.target.files[0];
    if (file) {
      setProfileImageFile(file);
      setPreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const profileData = {
      name,
      email,
      phone,
      postcode,
      profileImage: profileImageFile,
    };

    localStorage.setItem("customer_profile_setup", JSON.stringify({
      name,
      email,
      phone,
      postcode,
    }));

    navigate("/car-details", {
      state: profileData,
    });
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
                src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1200&q=80"
                alt="Create profile automotive"
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-br from-black/80 via-black/55 to-[#1a1206]/75" />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(229,187,115,0.22),transparent_35%),radial-gradient(circle_at_bottom_right,rgba(229,187,115,0.14),transparent_30%)]" />

              <div className="relative z-10 max-w-[520px]">
                <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#e5bb73]/30 bg-black/30 px-4 py-2 text-sm text-[#f1cf95] backdrop-blur-md">
                  <span className="h-2 w-2 rounded-full bg-[#e5bb73]" />
                  Complete Your MMC Profile
                </div>

                <h2 className="text-4xl xl:text-5xl font-bold leading-tight text-white">
                  Create Your Identity
                  <span className="block text-[#e5bb73]">
                    For Better Service Experience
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
                  <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#e5bb73]">
                    Setup Your Profile
                  </h1>
                  <p className="mt-3 text-sm sm:text-base md:text-lg text-white/60">
                    Let’s complete your profile for a personalized experience.
                  </p>
                </div>

                <div className="flex flex-col items-center">
                  <label className="group relative flex h-36 w-36 sm:h-40 sm:w-40 cursor-pointer items-center justify-center overflow-hidden rounded-[28px] border border-[#e5bb73]/40 bg-[#111722] transition hover:scale-[1.02]">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImage}
                      className="hidden"
                    />

                    {preview ? (
                      <img
                        src={preview}
                        alt="Profile"
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="flex flex-col items-center justify-center text-[#e5bb73]">
                        <Camera size={34} />
                        <span className="mt-2 text-xs text-white/60">
                          Upload Photo
                        </span>
                      </div>
                    )}
                  </label>

                  <p className="mt-3 text-sm text-white/60">
                    Upload Your Profile Photo
                  </p>
                </div>

                <div>
                  <label className="mb-2 block text-sm text-white/80">Name</label>
                  <div className="relative">
                    <UserCircle2
                      size={18}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-[#e5bb73]/80"
                    />
                    <input
                      type="text"
                      value={name}
                      readOnly
                      className="h-14 w-full rounded-xl border border-white/10 bg-[#111722] pl-11 pr-4 text-white/70 outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-2 block text-sm text-white/80">Email</label>
                  <div className="relative">
                    <Mail
                      size={18}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-[#e5bb73]/80"
                    />
                    <input
                      type="email"
                      value={email}
                      readOnly
                      className="h-14 w-full rounded-xl border border-white/10 bg-[#111722] pl-11 pr-4 text-white/70 outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-2 block text-sm text-white/80">
                    Phone Number
                  </label>
                  <div className="relative">
                    <Phone
                      size={18}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-[#e5bb73]/80"
                    />
                    <input
                      type="tel"
                      value={phone}
                      readOnly
                      className="h-14 w-full rounded-xl border border-white/10 bg-[#111722] pl-11 pr-4 text-white/70 outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-2 block text-sm text-white/80">
                    Enter Postcode
                  </label>
                  <div className="relative">
                    <MapPin
                      size={18}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-[#e5bb73]/80"
                    />
                    <input
                      type="text"
                      value={postcode}
                      onChange={(e) => setPostcode(e.target.value)}
                      maxLength={6}
                      placeholder="Enter postcode"
                      className="h-14 w-full rounded-xl border border-white/10 bg-[#111722] pl-11 pr-4 text-white outline-none placeholder:text-white/35 focus:border-[#e5bb73]/50"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="h-14 w-full rounded-xl bg-[#e5bb73] font-semibold text-black transition hover:opacity-90"
                >
                  Continue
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

export default SetupProfile;