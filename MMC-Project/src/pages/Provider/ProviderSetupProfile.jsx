import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Camera,
  Mail,
  Building2,
  Images,
  BadgeCheck,
  BriefcaseBusiness,
  ShieldCheck,
  Upload,
  X,
  MapPin,
  FileBadge,
  ImagePlus,
} from "lucide-react";
import Navbar from "../../components/dashboard/Navbar";
import Footer from "../../components/dashboard/Footer";

const ProviderSetupProfile = () => {
  const navigate = useNavigate();

  const [businessName, setBusinessName] = useState("");
  const [businessEmail, setBusinessEmail] = useState("");
  const [businessPhone, setBusinessPhone] = useState("");
  const [postcode, setPostcode] = useState("");
  const [address, setAddress] = useState("");

  const [logoPreview, setLogoPreview] = useState(null);
  const [setupImages, setSetupImages] = useState([]);
  const [setupPreviews, setSetupPreviews] = useState([]);

  const [isModalOpen, setIsModalOpen] = useState(false);

  const [finalCompanyName, setFinalCompanyName] = useState("");
  const [finalCompanyAddress, setFinalCompanyAddress] = useState("");
  const [finalPostcode, setFinalPostcode] = useState("");
  const [identityType, setIdentityType] = useState("");
  const [identityNumber, setIdentityNumber] = useState("");
  const [coverImage, setCoverImage] = useState(null);
  const [coverImagePreview, setCoverImagePreview] = useState(null);

  const handleLogoImage = (e) => {
    const file = e.target.files[0];
    if (file) {
      setLogoPreview(URL.createObjectURL(file));
    }
  };

  const handleSetupImages = (e) => {
    const files = Array.from(e.target.files).slice(0, 5);
    setSetupImages(files);

    const previews = files.map((file) => URL.createObjectURL(file));
    setSetupPreviews(previews);
  };

  const handleCoverImage = (e) => {
    const file = e.target.files[0];
    if (file) {
      setCoverImage(file);
      setCoverImagePreview(URL.createObjectURL(file));
    }
  };

  const handleContinue = (e) => {
    e.preventDefault();
    setFinalCompanyName(businessName);
    setFinalCompanyAddress(address);
    setFinalPostcode(postcode);
    setIsModalOpen(true);
  };

  const handleFinalSubmit = (e) => {
    e.preventDefault();

    const profileData = {
      businessName,
      businessEmail,
      businessPhone,
      postcode,
      address,
      logoPreview,
      setupImages,
      finalStep: {
        companyName: finalCompanyName,
        companyAddress: finalCompanyAddress,
        postcode: finalPostcode,
        identityType,
        identityNumber,
        coverImage,
      },
    };

    console.log("Final Business Profile Data:", profileData);

    setIsModalOpen(false);
    navigate("/provider/dashboard");
  };

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-[#05070b] px-4 pt-[110px] pb-12 text-white flex items-center justify-center overflow-hidden">
        <div className="relative w-full max-w-[1380px] rounded-[32px] overflow-hidden border border-white/10 bg-[#0b0f17] shadow-[0_25px_100px_rgba(0,0,0,0.65)]">
          <div className="absolute -top-28 -left-24 h-72 w-72 rounded-full bg-[#e5bb73]/10 blur-[90px]" />
          <div className="absolute -bottom-24 right-0 h-72 w-72 rounded-full bg-[#e5bb73]/10 blur-[90px]" />

          <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[860px]">
            {/* LEFT IMAGE SECTION */}
            <div className="relative hidden lg:flex items-end p-10 xl:p-14">
              <img
                src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=80"
                alt="Business setup profile"
                className="absolute inset-0 h-full w-full object-cover"
              />

              <div className="absolute inset-0 bg-gradient-to-br from-black/80 via-black/55 to-[#1a1206]/75" />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(229,187,115,0.22),transparent_35%),radial-gradient(circle_at_bottom_right,rgba(229,187,115,0.14),transparent_30%)]" />

              <div className="relative z-10 max-w-[520px]">
                <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#e5bb73]/30 bg-black/30 px-4 py-2 text-sm text-[#f1cf95] backdrop-blur-md">
                  <span className="h-2 w-2 rounded-full bg-[#e5bb73]" />
                  Setup Your Business Profile
                </div>

                <h2 className="text-4xl xl:text-5xl font-bold leading-tight text-white">
                  Build Your Business Identity
                  <span className="block text-[#e5bb73]">
                    And Start Getting More Leads
                  </span>
                </h2>

                <p className="mt-5 text-base xl:text-lg text-white/75 leading-7">
                  Add your business details, upload your workshop or service setup,
                  and create a trusted provider profile that customers can rely on.
                </p>

                <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-md">
                    <BriefcaseBusiness className="mb-3 text-[#e5bb73]" size={22} />
                    <h4 className="font-semibold text-white">Business Identity</h4>
                    <p className="mt-1 text-sm text-white/60">
                      Showcase your professional brand details.
                    </p>
                  </div>

                  <div className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-md">
                    <BadgeCheck className="mb-3 text-[#e5bb73]" size={22} />
                    <h4 className="font-semibold text-white">Trusted Presence</h4>
                    <p className="mt-1 text-sm text-white/60">
                      Build confidence with a complete provider profile.
                    </p>
                  </div>

                  <div className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-md">
                    <ShieldCheck className="mb-3 text-[#e5bb73]" size={22} />
                    <h4 className="font-semibold text-white">Professional Setup</h4>
                    <p className="mt-1 text-sm text-white/60">
                      Upload your setup to stand out from other providers.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT FORM SECTION */}
            <div className="relative flex items-center justify-center px-5 py-10 sm:px-8 md:px-10 lg:px-12">
              <form
                onSubmit={handleContinue}
                className="w-full max-w-[620px] rounded-[28px] border border-white/10 bg-[radial-gradient(circle_at_top,rgba(229,187,115,0.12),rgba(11,15,23,0.96)_55%)] p-6 sm:p-8 md:p-10 backdrop-blur-xl shadow-[0_15px_60px_rgba(0,0,0,0.45)] space-y-5"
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

                {/* MOBILE IMAGE CARD */}
                <div className="mb-6 lg:hidden overflow-hidden rounded-2xl border border-white/10 relative h-[220px]">
                  <img
                    src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=80"
                    alt="Business setup profile"
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/20" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <p className="text-[#e5bb73] text-sm font-medium">
                      Setup your business
                    </p>
                    <h3 className="text-xl font-bold text-white">
                      Premium Business Profile
                    </h3>
                  </div>
                </div>

                <div className="text-center lg:text-left">
                  <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#e5bb73] text-center">
                    Setup Business Profile
                  </h1>
                  <p className="mt-3 text-sm sm:text-base text-white/60 text-center">
                    Add your business details and upload your workshop setup.
                  </p>
                </div>

                {/* BUSINESS LOGO */}
                <div className="flex flex-col items-center">
                  <label className="group relative flex h-36 w-36 sm:h-40 sm:w-40 cursor-pointer items-center justify-center overflow-hidden rounded-[28px] border border-[#e5bb73]/40 bg-[#111722] transition hover:scale-[1.02] shadow-[0_10px_40px_rgba(229,187,115,0.10)]">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleLogoImage}
                      className="hidden"
                    />

                    {logoPreview ? (
                      <img
                        src={logoPreview}
                        alt="Business Logo"
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="flex flex-col items-center justify-center text-[#e5bb73]">
                        <Camera size={34} />
                        <span className="mt-2 text-xs text-white/60">
                          Upload Logo
                        </span>
                      </div>
                    )}

                    <div className="absolute inset-0 bg-black/20 opacity-0 transition group-hover:opacity-100" />
                  </label>

                  <p className="mt-3 text-sm text-white/60">
                    Upload Business Logo / Profile Image
                  </p>
                </div>

                <div>
                  <label className="mb-2 block text-sm text-white/80">
                    Business Name
                  </label>
                  <div className="relative">
                    <Building2
                      size={18}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-[#e5bb73]/80"
                    />
                    <input
                      type="text"
                      value={businessName}
                      onChange={(e) => setBusinessName(e.target.value)}
                      placeholder="Enter business name"
                      className="h-14 w-full rounded-xl border border-white/10 bg-[#111722] pl-11 pr-4 text-white outline-none placeholder:text-white/35 focus:border-[#e5bb73]/50"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-2 block text-sm text-white/80">
                    Business Email
                  </label>
                  <div className="relative">
                    <Mail
                      size={18}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-[#e5bb73]/80"
                    />
                    <input
                      type="email"
                      value={businessEmail}
                      onChange={(e) => setBusinessEmail(e.target.value)}
                      placeholder="Enter business email"
                      className="h-14 w-full rounded-xl border border-white/10 bg-[#111722] pl-11 pr-4 text-white outline-none placeholder:text-white/35 focus:border-[#e5bb73]/50"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-2 block text-sm text-white/80">
                    Business Address
                  </label>
                  <div className="relative">
                    <MapPin
                      size={18}
                      className="absolute left-4 top-5 text-[#e5bb73]/80"
                    />
                    <textarea
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="Enter business address"
                      rows="3"
                      className="w-full rounded-xl border border-white/10 bg-[#111722] pl-11 pr-4 py-4 text-white outline-none placeholder:text-white/35 focus:border-[#e5bb73]/50 resize-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-2 block text-sm text-white/80">
                    Postcode
                  </label>
                  <input
                    type="text"
                    value={postcode}
                    onChange={(e) => setPostcode(e.target.value)}
                    placeholder="Enter postcode"
                    className="h-14 w-full rounded-xl border border-white/10 bg-[#111722] px-4 text-white outline-none placeholder:text-white/35 focus:border-[#e5bb73]/50"
                  />
                </div>

                {/* SETUP IMAGES */}
                <div>
                  <label className="mb-3 block text-sm text-white/80">
                    Upload Images of Your Setup{" "}
                    <span className="text-white/40">(up to 5 images)</span>
                  </label>

                  <label className="group relative flex min-h-[150px] w-full cursor-pointer items-center justify-center overflow-hidden rounded-2xl border border-white/15 bg-[#111722] transition hover:border-[#e5bb73]/40">
                    <input
                      type="file"
                      accept="image/*"
                      multiple
                      onChange={handleSetupImages}
                      className="hidden"
                    />

                    {setupPreviews.length > 0 ? (
                      <div className="grid w-full grid-cols-2 sm:grid-cols-3 gap-3 p-4">
                        {setupPreviews.map((img, index) => (
                          <img
                            key={index}
                            src={img}
                            alt={`Setup ${index + 1}`}
                            className="h-24 w-full rounded-lg object-cover"
                          />
                        ))}
                      </div>
                    ) : (
                      <div className="flex flex-col items-center justify-center text-white/60 px-4 text-center">
                        <Images size={34} className="text-[#e5bb73]" />
                        <p className="mt-2 text-sm">Tap to upload setup images</p>
                        <Upload size={18} className="mt-2 text-[#e5bb73]/80" />
                      </div>
                    )}

                    <div className="absolute inset-0 bg-black/10 opacity-0 transition group-hover:opacity-100" />
                  </label>
                </div>

                <button
                  type="submit"
                  className="h-14 w-full rounded-xl bg-[#e5bb73] font-semibold text-black transition hover:opacity-90 shadow-[0_10px_30px_rgba(229,187,115,0.25)]"
                >
                  Continue
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* MODAL */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[999] flex items-center justify-center bg-black/70 px-4 backdrop-blur-sm">
          <div className="relative w-full max-w-2xl rounded-[28px] border border-white/10 bg-[#0b0f17] p-6 sm:p-8 shadow-[0_20px_80px_rgba(0,0,0,0.6)] max-h-[90vh] overflow-y-auto">
            <button
              type="button"
              onClick={() => setIsModalOpen(false)}
              className="absolute right-4 top-4 rounded-full border border-white/10 bg-white/5 p-2 text-white/70 hover:text-white"
            >
              <X size={18} />
            </button>

            <div className="mb-6 text-center">
              <h2 className="text-2xl sm:text-3xl font-bold text-[#e5bb73]">
                Set up your business profile
              </h2>
              <p className="mt-2 text-white/60 text-sm sm:text-base">
                Final step to complete your profile
              </p>
            </div>

            <form onSubmit={handleFinalSubmit} className="space-y-5">
              <div>
                <label className="mb-2 block text-sm text-white/80">
                  Company Name
                </label>
                <div className="relative">
                  <Building2
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-[#e5bb73]/80"
                  />
                  <input
                    type="text"
                    value={finalCompanyName}
                    onChange={(e) => setFinalCompanyName(e.target.value)}
                    placeholder="Enter company name"
                    className="h-14 w-full rounded-xl border border-white/10 bg-[#111722] pl-11 pr-4 text-white outline-none placeholder:text-white/35 focus:border-[#e5bb73]/50"
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm text-white/80">
                  Company Address
                </label>
                <div className="relative">
                  <MapPin
                    size={18}
                    className="absolute left-4 top-5 text-[#e5bb73]/80"
                  />
                  <textarea
                    value={finalCompanyAddress}
                    onChange={(e) => setFinalCompanyAddress(e.target.value)}
                    placeholder="Enter company address"
                    rows="3"
                    className="w-full rounded-xl border border-white/10 bg-[#111722] pl-11 pr-4 py-4 text-white outline-none placeholder:text-white/35 focus:border-[#e5bb73]/50 resize-none"
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm text-white/80">
                  Postcode
                </label>
                <input
                  type="text"
                  value={finalPostcode}
                  onChange={(e) => setFinalPostcode(e.target.value)}
                  placeholder="Enter postcode"
                  className="h-14 w-full rounded-xl border border-white/10 bg-[#111722] px-4 text-white outline-none placeholder:text-white/35 focus:border-[#e5bb73]/50"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm text-white/80">
                  Identity Type
                </label>
                <div className="relative">
                  <FileBadge
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-[#e5bb73]/80 z-10"
                  />
                  <select
                    value={identityType}
                    onChange={(e) => setIdentityType(e.target.value)}
                    className="h-14 w-full appearance-none rounded-xl border border-white/10 bg-[#111722] pl-11 pr-4 text-white outline-none focus:border-[#e5bb73]/50"
                  >
                    <option value="">Select identity type</option>
                    <option value="Passport">Passport</option>
                    <option value="Driving Licence">Driving Licence</option>
                    <option value="NID">NID</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm text-white/80">
                  Identity Number
                </label>
                <input
                  type="text"
                  value={identityNumber}
                  onChange={(e) => setIdentityNumber(e.target.value)}
                  placeholder="Enter identity number"
                  className="h-14 w-full rounded-xl border border-white/10 bg-[#111722] px-4 text-white outline-none placeholder:text-white/35 focus:border-[#e5bb73]/50"
                />
              </div>

              <div>
                <label className="mb-3 block text-sm text-white/80">
                  Cover Image
                </label>

                <label className="group relative flex min-h-[180px] w-full cursor-pointer items-center justify-center overflow-hidden rounded-2xl border border-white/15 bg-[#111722] transition hover:border-[#e5bb73]/40">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleCoverImage}
                    className="hidden"
                  />

                  {coverImagePreview ? (
                    <img
                      src={coverImagePreview}
                      alt="Cover Preview"
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex flex-col items-center justify-center text-white/60 px-4 text-center">
                      <ImagePlus size={34} className="text-[#e5bb73]" />
                      <p className="mt-2 text-sm">Tap to upload cover image</p>
                      <Upload size={18} className="mt-2 text-[#e5bb73]/80" />
                    </div>
                  )}
                </label>
              </div>

              <button
                type="submit"
                className="h-14 w-full rounded-xl bg-[#e5bb73] font-semibold text-black transition hover:opacity-90 shadow-[0_10px_30px_rgba(229,187,115,0.25)]"
              >
                Submit Profile
              </button>
            </form>
          </div>
        </div>
      )}

      <Footer />
    </>
  );
};

export default ProviderSetupProfile;