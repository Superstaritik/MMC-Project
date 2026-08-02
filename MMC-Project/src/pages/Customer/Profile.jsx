import React, { useEffect, useMemo, useState } from "react";
import {
  Bell,
  CarFront,
  CreditCard,
  HelpCircle,
  LogOut,
  Mail,
  MapPin,
  Pencil,
  Phone,
  ShieldCheck,
  User,
} from "lucide-react";
import { updateProfile } from "../../api/mmcServices";
import { useNavigate } from "react-router-dom";

const Profile = () => {
  const [loading, setLoading] = useState(false);
  const [saveMessage, setSaveMessage] = useState("");
  const [errors, setErrors] = useState({});
 const navigate = useNavigate();

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    carBrand: "",
    carModel: "",
    manufactureYear: "",
    registrationNumber: "",
    profileImage: null,
    carImage: null,
  });

  const [profilePreview, setProfilePreview] = useState("");
  const [carPreview, setCarPreview] = useState("");

  useEffect(() => {
    const storedUser =
      JSON.parse(localStorage.getItem("user")) ||
      JSON.parse(localStorage.getItem("customer")) ||
      {};

    setFormData((prev) => ({
      ...prev,
      firstName: storedUser.first_name || storedUser.firstName || "",
      lastName: storedUser.last_name || storedUser.lastName || "",
      email: storedUser.email || "",
      phone: storedUser.phone || "",
      carBrand: storedUser.car_brand || storedUser.carBrand || "",
      carModel: storedUser.car_model || storedUser.carModel || "",
      manufactureYear:
        storedUser.manufacture_year || storedUser.manufactureYear || "",
      registrationNumber:
        storedUser.registration_number || storedUser.registrationNumber || "",
    }));

    setProfilePreview(
      storedUser.profile_image_full_url ||
        storedUser.profile_image ||
        storedUser.image ||
        ""
    );

    setCarPreview(
      storedUser.car_image_full_url || storedUser.car_image || ""
    );
  }, []);

  const fullName = useMemo(() => {
    return `${formData.firstName} ${formData.lastName}`.trim() || "Your Name";
  }, [formData.firstName, formData.lastName]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));
  };

  const handleImageChange = (e, field) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setFormData((prev) => ({
      ...prev,
      [field]: file,
    }));

    const objectUrl = URL.createObjectURL(file);

    if (field === "profileImage") {
      setProfilePreview(objectUrl);
    } else {
      setCarPreview(objectUrl);
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.firstName.trim()) newErrors.firstName = "First name is required";
    if (!formData.lastName.trim()) newErrors.lastName = "Last name is required";
    if (!formData.email.trim()) newErrors.email = "Email is required";
    if (!formData.phone.trim()) newErrors.phone = "Phone is required";
    if (!formData.carBrand.trim()) newErrors.carBrand = "Car brand is required";
    if (!formData.carModel.trim()) newErrors.carModel = "Car model is required";
    if (!formData.manufactureYear.trim()) newErrors.manufactureYear = "Year is required";
    if (!formData.registrationNumber.trim()) {
      newErrors.registrationNumber = "Registration number is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaveMessage("");

    if (!validateForm()) return;

    try {
      setLoading(true);

      const payload = {
        firstName: formData.firstName,
        lastName: formData.lastName,
        email: formData.email,
        phone: formData.phone,
        carBrand: formData.carBrand,
        carModel: formData.carModel,
        manufactureYear: formData.manufactureYear,
        registrationNumber: formData.registrationNumber,
        profileImage: formData.profileImage,
        carImage: formData.carImage,
      };

      const res = await updateProfile(payload);

      setSaveMessage(res?.message || "Profile updated successfully");

      // updated local user save karne ke liye
      const existingUser =
        JSON.parse(localStorage.getItem("user")) ||
        JSON.parse(localStorage.getItem("customer")) ||
        {};

      const updatedUser = {
        ...existingUser,
        first_name: formData.firstName,
        last_name: formData.lastName,
        email: formData.email,
        phone: formData.phone,
        car_brand: formData.carBrand,
        car_model: formData.carModel,
        manufacture_year: formData.manufactureYear,
        registration_number: formData.registrationNumber,
      };

      localStorage.setItem("user", JSON.stringify(updatedUser));
    } catch (error) {
      console.error("Profile update error:", error);
      setSaveMessage(
        error?.response?.data?.message || "Something went wrong while updating profile"
      );
    } finally {
      setLoading(false);
    }
  };

  const menuItems = [
    { icon: <ShieldCheck size={18} />, label: "Change password" },
    { icon: <CreditCard size={18} />, label: "Saved Cards" },
    { icon: <CreditCard size={18} />, label: "Payment History" },
    { icon: <HelpCircle size={18} />, label: "FAQs" },
    { icon: <Phone size={18} />, label: "Contact Supports" },
  ];

  return (
    <div className="min-h-screen bg-[#05070b] text-white px-4 py-8 md:px-8">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 lg:grid-cols-[380px_1fr]">
        {/* LEFT SIDE */}
        <div className="space-y-5">
          <div className="rounded-[28px] border border-white/15 bg-[radial-gradient(circle_at_top,rgba(229,187,115,0.16),rgba(5,7,11,0.95)_58%)] p-5 shadow-[0_15px_50px_rgba(0,0,0,0.35)]">
            <div className="mb-5 flex items-center justify-between">
              <button  onClick={() => navigate(-1)} className="flex h-10 w-10 items-center justify-center rounded-xl bg-black/60 border border-white/10" path={-1}>
                <span className="text-lg" >‹</span>
              </button>
              <h2 className="text-xl font-semibold">My profile</h2>
              <button className="flex h-10 w-10 items-center justify-center rounded-xl bg-black/60 border border-white/10">
                <Bell size={18} />
              </button>
            </div>

            <div className="rounded-[22px] border border-white/20 bg-white/5 p-4">
              <div className="flex items-start gap-4">
                <img
                  src={
                    profilePreview ||
                    "https://dummyimage.com/100x100/1f2937/ffffff&text=User"
                  }
                  alt="profile"
                  className="h-20 w-20 rounded-2xl object-cover"
                />

                <div className="flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="text-lg font-semibold">{fullName}</h3>
                      <p className="mt-1 text-sm text-white/70">{formData.email || "email@example.com"}</p>
                      <p className="mt-1 text-sm text-white/70">{formData.phone || "+91 00000 00000"}</p>
                    </div>
                    <button className="rounded-xl border border-[#e5bb73]/40 p-2 text-[#e5bb73]">
                      <Pencil size={16} />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-5 rounded-[22px] border border-white/20 bg-white/5 p-4">
              <h3 className="mb-4 text-xl font-semibold">My Vehicles</h3>

              <div className="flex items-center gap-3 text-white/85">
                <CarFront className="text-[#e5bb73]" size={18} />
                <span className="text-sm">
                  {formData.carBrand && formData.carModel
                    ? `${formData.carBrand} ${formData.carModel} ${formData.manufactureYear || ""}`
                    : "No vehicle added yet"}
                </span>
              </div>

              <button
                type="button"
                className="mt-4 flex items-center gap-2 text-sm text-[#e5bb73]"
              >
                <span className="text-lg">+</span>
                Add New Vehicle
              </button>
            </div>

            <div className="mt-5 rounded-[22px] border border-white/20 bg-white/5 p-4">
              <h3 className="mb-4 text-xl font-semibold">Account settings</h3>

              <div className="space-y-4">
                {menuItems.map((item) => (
                  <button
                    key={item.label}
                    type="button"
                    className="flex items-center gap-3 text-sm text-white/80 transition hover:text-[#e5bb73]"
                  >
                    <span className="text-[#e5bb73]">{item.icon}</span>
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="button"
              className="mt-6 h-14 w-full rounded-2xl bg-[#e5bb73] font-semibold text-black transition hover:opacity-90"
            >
              Switch to mechanic
            </button>

            <button
              type="button"
              className="mt-4 flex h-14 w-full items-center justify-center gap-2 rounded-2xl border border-red-500/70 bg-transparent font-semibold text-red-500 transition hover:bg-red-500/10"
            >
              <LogOut size={18} />
              Logout
            </button>

            <p className="mt-8 text-center text-sm text-white/50">App Version 2.1.0</p>
          </div>

          {/* Optional left side image */}
          <div className="hidden overflow-hidden rounded-[28px] border border-white/10 bg-white/5 lg:block">
            <img
               src="https://images.unsplash.com/photo-1558655146-d09347e92766" 
              alt="profile side visual"
              className="h-[260px] w-full object-cover"
            />
          </div>
        </div>

        {/* RIGHT SIDE FORM */}
        <div className="rounded-[28px] border border-white/15 bg-[radial-gradient(circle_at_top,rgba(229,187,115,0.12),rgba(5,7,11,0.96)_65%)] p-5 md:p-8 shadow-[0_15px_50px_rgba(0,0,0,0.35)]">
          <div className="mb-6">
            <h2 className="text-2xl font-semibold md:text-3xl">Edit Profile</h2>
            <p className="mt-2 text-sm text-white/60">
              Update your personal and vehicle details here.
            </p>
          </div>

          {saveMessage ? (
            <div className="mb-5 rounded-2xl border border-[#e5bb73]/30 bg-[#e5bb73]/10 px-4 py-3 text-sm text-[#f3d39b]">
              {saveMessage}
            </div>
          ) : null}

          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Personal Info */}
            <div>
              <h3 className="mb-4 text-lg font-semibold text-[#e5bb73]">
                Personal Information
              </h3>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <InputField
                  label="First Name"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleChange}
                  placeholder="Enter first name"
                  icon={<User size={18} />}
                  error={errors.firstName}
                />
                <InputField
                  label="Last Name"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleChange}
                  placeholder="Enter last name"
                  icon={<User size={18} />}
                  error={errors.lastName}
                />
                <InputField
                  label="Email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter email"
                  icon={<Mail size={18} />}
                  error={errors.email}
                />
                <InputField
                  label="Phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Enter phone"
                  icon={<Phone size={18} />}
                  error={errors.phone}
                />
              </div>

              <div className="mt-5">
                <label className="mb-2 block text-sm font-medium text-white/80">
                  Profile Image
                </label>
                <div className="rounded-2xl border border-dashed border-white/20 p-4">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleImageChange(e, "profileImage")}
                    className="block w-full text-sm text-white file:mr-4 file:rounded-xl file:border-0 file:bg-[#e5bb73] file:px-4 file:py-2 file:font-medium file:text-black"
                  />
                  {profilePreview && (
                    <img
                      src={profilePreview}
                      alt="profile preview"
                      className="mt-4 h-28 w-28 rounded-2xl object-cover"
                    />
                  )}
                </div>
              </div>
            </div>

            {/* Vehicle Info */}
            <div>
              <h3 className="mb-4 text-lg font-semibold text-[#e5bb73]">
                Vehicle Information
              </h3>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <InputField
                  label="Car Brand"
                  name="carBrand"
                  value={formData.carBrand}
                  onChange={handleChange}
                  placeholder="BMW / Audi / Honda"
                  icon={<CarFront size={18} />}
                  error={errors.carBrand}
                />
                <InputField
                  label="Car Model"
                  name="carModel"
                  value={formData.carModel}
                  onChange={handleChange}
                  placeholder="Enter model"
                  icon={<CarFront size={18} />}
                  error={errors.carModel}
                />
                <InputField
                  label="Manufacture Year"
                  name="manufactureYear"
                  value={formData.manufactureYear}
                  onChange={handleChange}
                  placeholder="2023"
                  icon={<MapPin size={18} />}
                  error={errors.manufactureYear}
                />
                <InputField
                  label="Registration Number"
                  name="registrationNumber"
                  value={formData.registrationNumber}
                  onChange={handleChange}
                  placeholder="MP09AB1234"
                  icon={<ShieldCheck size={18} />}
                  error={errors.registrationNumber}
                />
              </div>

              <div className="mt-5">
                <label className="mb-2 block text-sm font-medium text-white/80">
                  Car Image
                </label>
                <div className="rounded-2xl border border-dashed border-white/20 p-4">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleImageChange(e, "carImage")}
                    className="block w-full text-sm text-white file:mr-4 file:rounded-xl file:border-0 file:bg-[#e5bb73] file:px-4 file:py-2 file:font-medium file:text-black"
                  />
                  {carPreview && (
                    <img
                      src={carPreview}
                      alt="car preview"
                      className="mt-4 h-32 w-full max-w-xs rounded-2xl object-cover"
                    />
                  )}
                </div>
              </div>
            </div>

            <div className="flex justify-end">
              <button
                type="submit"
                disabled={loading}
                className="h-14 rounded-2xl bg-[#e5bb73] px-8 font-semibold text-black transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? "Saving..." : "Save Profile"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

const InputField = ({
  label,
  name,
  value,
  onChange,
  placeholder,
  icon,
  type = "text",
  error,
}) => {
  return (
    <div>
      <label className="mb-2 block text-sm font-medium text-white/80">
        {label}
      </label>

      <div
        className={`flex h-14 items-center gap-3 rounded-2xl border bg-white/5 px-4 ${
          error ? "border-red-500/70" : "border-white/15"
        }`}
      >
        <span className="text-[#e5bb73]">{icon}</span>
        <input
          type={type}
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className="h-full w-full bg-transparent text-white outline-none placeholder:text-white/35"
        />
      </div>

      {error ? <p className="mt-2 text-xs text-red-400">{error}</p> : null}
    </div>
  );
};

export default Profile;