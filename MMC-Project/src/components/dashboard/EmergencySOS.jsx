import React, { useState } from "react";
import {
  MapPin,
  Car,
  AlertTriangle,
  ChevronDown,
  X,
} from "lucide-react";
import mechanicImg from "../../assets/Emergency.webp";

const EmergencySOS = () => {
  const [agree, setAgree] = useState(false);
  const [showPolicy, setShowPolicy] = useState(false);

  return (
    <>
      <section className="bg-[#0b0f19] py-16 md:py-1 px-4 overflow-hidden">
        <div className="max-w-7xl mt-12 ml-49 mx-auto grid lg:grid-cols-2 mb-12 gap-12 items-center">
          
          {/* LEFT - SOS FORM */}
          <div className="order-2 lg:order-1">
            <div className="mb-8 text-center lg:text-left mt-12">
              <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-4">
                Emergency <span className="text-[#FAD293]">Assistance</span>
              </h2>
              <p className="text-gray-400 text-lg">
                Fill the details below for immediate breakdown support.
              </p>
            </div>

            <form className="space-y-5 p-8 rounded-3xl bg-[#FAD293] shadow-[0_20px_50px_rgba(255,193,7,0.15)] relative overflow-hidden">
              {/* Postcode */}
              <div className="relative">
                <MapPin
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-black/60"
                  size={20}
                />
                <input
                  type="text"
                  placeholder="Enter Postcode"
                  className="w-full h-14 pl-12 pr-4 rounded-xl bg-black/5 text-black placeholder:text-black/50 border border-black/10 outline-none focus:border-black/30 transition-all font-medium"
                />
              </div>

              {/* Car Number */}
              <div className="relative">
                <Car
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-black/60"
                  size={20}
                />
                <input
                  type="text"
                  placeholder="Car Registration Number (e.g. MH12 AB 1234)"
                  className="w-full h-14 pl-12 pr-4 rounded-xl bg-black/5 text-black placeholder:text-black/50 border border-black/10 outline-none focus:border-black/30 transition-all font-medium"
                />
              </div>

              {/* Emergency Dropdown */}
              <div className="relative">
                <AlertTriangle
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-black/60 z-10"
                  size={20}
                />
                <select className="w-full h-14 pl-12 pr-10 rounded-xl bg-black/5 text-black border border-black/10 outline-none focus:border-black/30 appearance-none font-medium cursor-pointer">
                  <option value="">Select Your Emergency</option>
                  <option>Locked Keys in Car</option>
                  <option>Flat Tyre / Puncture</option>
                  <option>Battery Jumpstart</option>
                  <option>Engine Overheating</option>
                  <option>Fuel Delivery</option>
                  <option>Towing Request</option>
                </select>
                <ChevronDown
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-black/60 pointer-events-none"
                  size={20}
                />
              </div>

              {/* Description */}
              <textarea
                placeholder="Any specific landmarks or details..."
                rows="3"
                className="w-full rounded-xl p-4 bg-black/5 text-black placeholder:text-black/50 border border-black/10 outline-none focus:border-black/30 resize-none font-medium transition-all"
              />

              {/* Privacy Check */}
              <label className="flex items-center gap-3 cursor-pointer group">
                <input
                  type="checkbox"
                  checked={agree}
                  onChange={() => setAgree(!agree)}
                  className="w-5 h-5 accent-black rounded border-none"
                />
                <span className="text-sm text-black/70 group-hover:text-black transition-colors">
                  I agree to the{" "}
                  <button
                    type="button"
                    onClick={(e) => {
                      e.preventDefault();
                      setShowPolicy(true);
                    }}
                    className="font-bold underline hover:text-black"
                  >
                    Privacy Policy
                  </button>
                </span>
              </label>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={!agree}
                className={`w-full h-14 rounded-xl font-bold text-lg shadow-xl transition-all flex items-center justify-center gap-2 ${
                  agree
                    ? "bg-black text-white hover:scale-[1.02] active:scale-95"
                    : "bg-black/20 text-black/40 cursor-not-allowed"
                }`}
              >
                Request Immediate Help
              </button>
            </form>
          </div>

          {/* RIGHT - IMAGE */}
          <div className="order-1 ml-14 lg:order-2 relative group">
            <div>
              <div className="absolute pointer-events-none"></div>

              <div className="relative z-20 text-center">
                <h3 className="text-3xl md:text-4xl font-black text-white leading-tight mb-4 italic">
                  STRANDED? <span className="text-[#FAD293]">RELAX.</span>
                </h3>
                <p className="text-gray-400 text-base md:text-lg mb-12">
                  Our nearest response team is automatically alerted once you
                  submit the form.
                </p>
              </div>

              <div className="relative z-12 w-full flex justify-center mr-27">
                <img
                  src={mechanicImg}
                  alt="Emergency Mechanic"
                  className="w-full max-w-[480px] h-auto object-contain rounded drop-shadow-[0_20px_50px_rgba(0,0,0,0.5)] transition-transform duration-700 group-hover:scale-110"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PRIVACY POLICY MODAL */}
      {showPolicy && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-4">
          <div className="w-full max-w-3xl rounded-3xl bg-[#111827] text-white shadow-2xl border border-white/10 overflow-hidden">
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">
              <h2 className="text-2xl font-bold text-[#FAD293]">
                MMC Privacy Policy
              </h2>
              <button
                onClick={() => setShowPolicy(false)}
                className="p-2 rounded-full hover:bg-white/10 transition"
              >
                <X size={22} />
              </button>
            </div>

            {/* Body */}
            <div className="px-6 py-5 max-h-[70vh] overflow-y-auto space-y-5 text-sm md:text-base text-gray-300 leading-7">
              <p>
                At <span className="font-semibold text-white">MMC (Motor Mechanic Connect)</span>, 
                we value your privacy and are committed to protecting your personal information.
              </p>

              <div>
                <h3 className="text-white font-semibold text-lg mb-2">
                  1. Information We Collect
                </h3>
                <p>
                  We may collect details such as your name, contact number,
                  location, vehicle registration number, service request details,
                  and any emergency breakdown information you provide.
                </p>
              </div>

              <div>
                <h3 className="text-white font-semibold text-lg mb-2">
                  2. How We Use Your Information
                </h3>
                <p>
                  Your information is used to connect you with the nearest
                  mechanic or service provider, respond to emergency requests,
                  improve customer support, and enhance the overall MMC platform experience.
                </p>
              </div>

              <div>
                <h3 className="text-white font-semibold text-lg mb-2">
                  3. Sharing of Information
                </h3>
                <p>
                  We only share necessary details with verified mechanics,
                  workshops, towing providers, or roadside support partners to
                  fulfill your request efficiently.
                </p>
              </div>

              <div>
                <h3 className="text-white font-semibold text-lg mb-2">
                  4. Data Protection
                </h3>
                <p>
                  MMC takes reasonable technical and organizational measures to
                  protect your data from unauthorized access, misuse, or disclosure.
                </p>
              </div>

              <div>
                <h3 className="text-white font-semibold text-lg mb-2">
                  5. User Consent
                </h3>
                <p>
                  By using MMC services and submitting this form, you consent to
                  the collection and use of your information in accordance with
                  this Privacy Policy.
                </p>
              </div>

              <div>
                <h3 className="text-white font-semibold text-lg mb-2">
                  6. Contact Us
                </h3>
                <p>
                  If you have any questions regarding this Privacy Policy, you may
                  contact the MMC support team for assistance.
                </p>
              </div>
            </div>

            {/* Footer */}
            <div className="px-6 py-4 border-t border-white/10 flex justify-end">
              <button
                onClick={() => setShowPolicy(false)}
                className="bg-[#FAD293] text-black font-semibold px-5 py-2 rounded-xl hover:scale-105 transition"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default EmergencySOS;