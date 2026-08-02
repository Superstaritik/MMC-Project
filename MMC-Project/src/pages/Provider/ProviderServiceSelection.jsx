import React, { useState } from "react";
import { ChevronDown, ArrowLeft } from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";
import Navbar from "../../components/dashboard/Navbar";
import Footer from "../../components/dashboard/Footer";

const smartRepairOptions = [
  "Alloy Refurbishment",
  "Bodywork Repair",
  "Dent Removal",
  "Bumper Scuff Repair",
  "Scratch Removal",
  "Interior Leather Seat Repairs",
  "Chip Repair",
];

const otherServiceOptions = [
  "Car Wash",
  "Tyre Fittings And Repair",
  "Interior Repairs",
  "Modifications",
  "Cars Parts And Accessories",
  "Engine Cleaning",
  "Vinyl Wraps",
  "Mirror Change",
  "AC Vent Cleaning",
  "Battery Check & Replacement",
  "Puncture Repair",
  "Other (Not Listed)",
];

const chauffeurOptions = ["Chauffeur Service", "Care Hire"];

const ProviderServiceSelection = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const signupData = location.state || {};

  const [serviceType, setServiceType] = useState("smart");
  const [showServiceDropdown, setShowServiceDropdown] = useState(false);
  const [showSecondDropdown, setShowSecondDropdown] = useState(false);

  const [selectedSmartRepair, setSelectedSmartRepair] = useState([]);
  const [selectedOtherServices, setSelectedOtherServices] = useState([]);
  const [selectedChauffeur, setSelectedChauffeur] = useState("");

  const toggleCheckbox = (value, list, setList) => {
    if (list.includes(value)) {
      setList(list.filter((item) => item !== value));
    } else {
      setList([...list, value]);
    }
  };

  const handleContinue = () => {
    const providerServicesData = {
      ...signupData,
      providerType: serviceType,
      smartRepair: selectedSmartRepair,
      otherServices: selectedOtherServices,
      chauffeurService: selectedChauffeur,
    };

    console.log("Provider Services:", providerServicesData);

    navigate("/provider/setup-profile", {
      state: providerServicesData,
    });
  };

  const isContinueDisabled =
    serviceType === "smart"
      ? selectedSmartRepair.length === 0 && selectedOtherServices.length === 0
      : !selectedChauffeur;

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-[#05070b] px-4 pt-[110px] pb-12 text-white flex items-center justify-center">
        <div className="w-full max-w-[420px] rounded-[30px] border border-white/10 bg-[radial-gradient(circle_at_top,rgba(229,187,115,0.18),rgba(11,15,23,0.98)_60%)] p-5 sm:p-6 shadow-[0_20px_80px_rgba(0,0,0,0.6)]">
          {/* Back */}
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="mb-4 flex items-center gap-2 text-white/70 hover:text-white transition"
          >
            <ArrowLeft size={18} />
          </button>

          {/* Header */}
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

          {/* First Dropdown */}
          <div className="mb-4">
            <label className="mb-2 block text-xs text-white/70">
              Choose Service Type
            </label>

            <button
              type="button"
              onClick={() => setShowServiceDropdown(!showServiceDropdown)}
              className="flex h-12 w-full items-center justify-between rounded-lg border border-white/20 bg-[#111722] px-4 text-left text-sm text-white"
            >
              <span>
                {serviceType === "smart"
                  ? "Smart Repair/ Other Car Services"
                  : "Chauffeur Service/ Care Hire"}
              </span>
              <ChevronDown
                size={18}
                className={`transition ${showServiceDropdown ? "rotate-180" : ""}`}
              />
            </button>

            {showServiceDropdown && (
              <div className="mt-2 overflow-hidden rounded-lg border border-white/15 bg-[#111722]">
                <button
                  type="button"
                  onClick={() => {
                    setServiceType("smart");
                    setShowServiceDropdown(false);
                    setShowSecondDropdown(true);
                  }}
                  className={`w-full px-4 py-3 text-left text-sm transition ${
                    serviceType === "smart"
                      ? "bg-[#e5bb73] text-black"
                      : "text-white hover:bg-white/5"
                  }`}
                >
                  Smart Repair/ Other Car Services
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setServiceType("chauffeur");
                    setShowServiceDropdown(false);
                    setShowSecondDropdown(true);
                  }}
                  className={`w-full px-4 py-3 text-left text-sm transition ${
                    serviceType === "chauffeur"
                      ? "bg-[#e5bb73] text-black"
                      : "text-white hover:bg-white/5"
                  }`}
                >
                  Chauffeur Service/ Care Hire
                </button>
              </div>
            )}
          </div>

          {/* Second Dropdown */}
          <div className="mb-6">
            <button
              type="button"
              onClick={() => setShowSecondDropdown(!showSecondDropdown)}
              className="flex h-12 w-full items-center justify-between rounded-lg border border-white/20 bg-[#111722] px-4 text-left text-sm text-white"
            >
              <span>
                {serviceType === "smart"
                  ? "Smart Repair/ Other Car Services"
                  : "Chauffeur Service/ Care Hire"}
              </span>
              <ChevronDown
                size={18}
                className={`transition ${showSecondDropdown ? "rotate-180" : ""}`}
              />
            </button>

            {showSecondDropdown && serviceType === "smart" && (
              <div className="mt-2 overflow-hidden rounded-lg border border-[#e5bb73]/30 bg-[#151923]">
                {/* Smart Repair */}
                <div className="bg-[#e5bb73] px-4 py-3 text-sm font-semibold text-black">
                  Smart Repair
                </div>

                <div className="space-y-3 px-4 py-4">
                  {smartRepairOptions.map((item) => (
                    <label
                      key={item}
                      className="flex items-center gap-3 text-sm text-white/85 cursor-pointer"
                    >
                      <input
                        type="checkbox"
                        checked={selectedSmartRepair.includes(item)}
                        onChange={() =>
                          toggleCheckbox(
                            item,
                            selectedSmartRepair,
                            setSelectedSmartRepair
                          )
                        }
                        className="h-4 w-4 rounded border border-white/30 bg-transparent accent-[#e5bb73]"
                      />
                      <span>{item}</span>
                    </label>
                  ))}
                </div>

                {/* Other Services */}
                <div className="bg-[#e5bb73] px-4 py-3 text-sm font-semibold text-black">
                  Other Services
                </div>

                <div className="space-y-3 px-4 py-4">
                  {otherServiceOptions.map((item) => (
                    <label
                      key={item}
                      className="flex items-center gap-3 text-sm text-white/85 cursor-pointer"
                    >
                      <input
                        type="checkbox"
                        checked={selectedOtherServices.includes(item)}
                        onChange={() =>
                          toggleCheckbox(
                            item,
                            selectedOtherServices,
                            setSelectedOtherServices
                          )
                        }
                        className="h-4 w-4 rounded border border-white/30 bg-transparent accent-[#e5bb73]"
                      />
                      <span>{item}</span>
                    </label>
                  ))}

                  <input
                    type="text"
                    placeholder="e.g. ceramic coating, taxi delivery, etc."
                    className="mt-2 h-10 w-full rounded-md border border-white/15 bg-[#10141d] px-3 text-xs text-white outline-none placeholder:text-white/30"
                  />
                </div>
              </div>
            )}

            {showSecondDropdown && serviceType === "chauffeur" && (
              <div className="mt-2 overflow-hidden rounded-lg border border-[#e5bb73]/30 bg-[#151923] px-4 py-4 space-y-4">
                {chauffeurOptions.map((item) => (
                  <label
                    key={item}
                    className="flex items-center gap-3 text-sm text-white/85 cursor-pointer"
                  >
                    <input
                      type="radio"
                      name="chauffeurService"
                      checked={selectedChauffeur === item}
                      onChange={() => setSelectedChauffeur(item)}
                      className="h-4 w-4 accent-[#e5bb73]"
                    />
                    <span>{item}</span>
                  </label>
                ))}
              </div>
            )}
          </div>

          {/* Continue */}
          <button
            type="button"
            disabled={isContinueDisabled}
            onClick={handleContinue}
            className={`h-12 w-full rounded-lg text-sm font-semibold transition ${
              isContinueDisabled
                ? "cursor-not-allowed bg-gray-500/50 text-white"
                : "bg-[#e5bb73] text-black hover:opacity-90"
            }`}
          >
            Continue
          </button>
        </div>
      </div>

      <Footer />
    </>
  );
};

export default ProviderServiceSelection;