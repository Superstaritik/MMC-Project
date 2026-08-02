import React, { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import CustomerNavbar from "../../CustomerNavbar";
import Footer from "../../../../components/dashboard/Footer";
import {
  ArrowLeft,
  Bell,
  Search,
  SlidersHorizontal,
  MapPin,
  LocateFixed,
  Star,
} from "lucide-react";
import Logo from "../../../../assets/logo-MMC.png";
import { searchCar } from "../../../../api/mmcServices";

const ChipOptions = ["All Cars", "Sedan", "SUV", "Luxury", "Sports"];

const ChauffeurSearch = () => {
  const navigate = useNavigate();

  const [searchText, setSearchText] = useState("");
  const [postcode, setPostCode] = useState("");
  const [cars, setCars] = useState([]);
  const [activeChip, setActiveChip] = useState("All Cars");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchCar = async () => {
      try {
        setLoading(true);
        setError("");

        const booking = JSON.parse(
          localStorage.getItem("chauffeurBookingState") || "{}"
        );

        const carTypeId = booking?.car_type_id;
        const travelDate = booking?.formData?.travelDate;
        const savedPostcode = booking?.formData?.postcode || "";

        if (savedPostcode) {
          setPostCode(savedPostcode);
        }

        if (!carTypeId || !travelDate) {
          setError("Missing booking data. Please go back and search again.");
          setCars([]);
          return;
        }

        const res = await searchCar(carTypeId, travelDate, 10, 0);
        setCars(Array.isArray(res) ? res : []);
      } catch (error) {
        console.error("Car hire fetch error:", error?.response?.data || error);
        setError(error?.response?.data?.message || "Failed to fetch cars.");
        setCars([]);
      } finally {
        setLoading(false);
      }
    };

    fetchCar();
  }, []);

  const filteredCars = useMemo(() => {
    let data = [...cars];

    if (searchText.trim()) {
      const query = searchText.toLowerCase();

      data = data.filter((item) =>
        [
          item?.brand,
          item?.model,
          item?.type?.name,
          item?.service_category,
          item?.address,
          item?.preferred_areas,
          item?.car_name,
          item?.name,
          item?.provider?.company_name,
          item?.provider_name,
        ]
          .filter(Boolean)
          .some((value) => String(value).toLowerCase().includes(query))
      );
    }

    if (postcode.trim()) {
      data = data.filter((item) =>
        [
          item?.postcode,
          item?.address,
          item?.preferred_areas,
          item?.location,
        ]
          .filter(Boolean)
          .some((value) =>
            String(value).toLowerCase().includes(postcode.toLowerCase())
          )
      );
    }

    if (activeChip === "Sedan") {
      data = data.filter((item) =>
        ["sedan", "saloon", "executive"].some((keyword) =>
          `${item?.brand || ""} ${item?.model || ""} ${item?.name || ""} ${
            item?.type?.name || ""
          }`
            .toLowerCase()
            .includes(keyword)
        )
      );
    }

    if (activeChip === "SUV") {
      data = data.filter((item) =>
        ["suv", "xuv", "range rover", "land rover"].some((keyword) =>
          `${item?.brand || ""} ${item?.model || ""} ${item?.name || ""} ${
            item?.type?.name || ""
          }`
            .toLowerCase()
            .includes(keyword)
        )
      );
    }

    if (activeChip === "Luxury") {
      data = data.filter((item) =>
        ["mercedes", "bmw", "audi", "jaguar", "lexus", "range rover"].some(
          (brand) =>
            `${item?.brand || ""} ${item?.model || ""} ${item?.name || ""}`
              .toLowerCase()
              .includes(brand)
        )
      );
    }

    if (activeChip === "Sports") {
      data = data.filter((item) =>
        ["sport", "sports", "coupe", "gt"].some((keyword) =>
          `${item?.brand || ""} ${item?.model || ""} ${item?.name || ""}`
            .toLowerCase()
            .includes(keyword)
        )
      );
    }

    return data;
  }, [cars, searchText, postcode, activeChip]);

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
            {/* LEFT SIDE */}
            <div className="px-5 py-8 sm:px-8 sm:py-10 lg:px-10">
              <div className="w-full">
                <div className="rounded-[28px] border border-white/10 bg-[radial-gradient(circle_at_top,rgba(229,187,115,0.12),rgba(11,15,23,0.96)_55%)] p-5 shadow-[0_15px_60px_rgba(0,0,0,0.45)] backdrop-blur-xl sm:p-6">
                  <h2 className="text-center text-3xl font-bold text-[#e5bb73] sm:text-4xl">
                    Available Chauffeurs
                  </h2>

                  <div className="mt-6 flex items-center gap-3">
                    <div className="flex h-14 flex-1 items-center rounded-xl border border-white/10 bg-[#111722] px-4">
                      <Search size={18} className="text-[#e5bb73]" />
                      <input
                        type="text"
                        placeholder="Search car brand, model"
                        value={searchText}
                        onChange={(e) => setSearchText(e.target.value)}
                        className="h-full w-full bg-transparent px-3 text-sm text-white outline-none placeholder:text-white/35"
                      />
                    </div>

                    <button
                      type="button"
                      className="flex h-14 w-14 items-center justify-center rounded-xl border border-white/10 bg-[#111722] text-white/80 transition hover:border-[#e5bb73]/30 hover:text-[#e5bb73]"
                    >
                      <SlidersHorizontal size={18} />
                    </button>
                  </div>

                  <div className="mt-5 rounded-2xl bg-[#e5bb73] px-5 py-5 text-black">
                    <h3 className="text-xl font-bold">
                      Where do you want to hire a car?
                    </h3>

                    <div className="mt-4 flex h-14 items-center rounded-xl border-2 border-black/70 px-4">
                      <MapPin size={18} className="text-black" />
                      <input
                        type="text"
                        placeholder="Enter postcode"
                        value={postcode}
                        onChange={(e) => setPostCode(e.target.value)}
                        className="h-full w-full bg-transparent px-3 text-sm font-semibold uppercase text-black outline-none placeholder:text-black/50"
                      />
                      <button
                        type="button"
                        className="text-black transition hover:scale-110"
                      >
                        <LocateFixed size={18} />
                      </button>
                    </div>
                  </div>

                  <div className="mt-5 flex gap-3 overflow-x-auto pb-1">
                    {ChipOptions.map((chip) => (
                      <button
                        key={chip}
                        type="button"
                        onClick={() => setActiveChip(chip)}
                        className={`whitespace-nowrap rounded-xl border px-4 py-2 text-sm font-medium transition ${
                          activeChip === chip
                            ? "border-[#e5bb73] bg-[#e5bb73] text-black"
                            : "border-white/15 bg-white/5 text-white/90"
                        }`}
                      >
                        {chip}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mt-6 space-y-4">
                  {loading ? (
                    <div className="rounded-[24px] border border-white/10 bg-white/5 p-8 text-center text-white/70">
                      Loading chauffeur cars...
                    </div>
                  ) : error ? (
                    <div className="rounded-[24px] border border-red-500/20 bg-red-500/10 p-8 text-center text-red-300">
                      {error}
                    </div>
                  ) : filteredCars.length === 0 ? (
                    <div className="rounded-[24px] border border-white/10 bg-white/5 p-8 text-center text-white/70">
                      No cars found
                    </div>
                  ) : (
                    filteredCars.map((car, index) => {
                      const image =
                        car?.image_full_path?.[0] ||
                        car?.image_full_path ||
                        car?.thumbnail_full_path ||
                        "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1200&q=80";

                      const providerName =
                        car?.provider?.company_name ||
                        car?.provider_name ||
                        car?.company_name ||
                        "Royal Chauffeurs";

                      const title =
                        car?.brand && car?.model
                          ? `${car.brand} ${car.model}`
                          : car?.car_name || car?.name || "Luxury Car";

                      const subtitle =
                        car?.type?.name ||
                        car?.vehicle_type ||
                        car?.service_category ||
                        "Luxury Sedan";

                      const rating = Number(car?.avg_rating || car?.rating || 4.8);
                      const reviews =
                        car?.rating_count || car?.reviews_count || "1.5K";

                      const isAvailable =
                        car?.is_available === 0 ||
                        String(car?.status || "").toLowerCase() === "booked"
                          ? false
                          : true;

                      const priceValue =
                        Number(car?.hourly_rate || 0) > 0
                          ? Number(car.hourly_rate)
                          : Number(car?.daily_rate || 0);

                      const price =
                        priceValue > 0
                          ? `£${priceValue.toFixed(2)}`
                          : "Price on Request";

                      const priceUnit =
                        Number(car?.hourly_rate || 0) > 0 ? "per hour" : "per day";

                      return (
                        <div
                          key={car?.id || index}
                          className="rounded-[24px] border border-white/10 bg-[linear-gradient(180deg,#151515_0%,#0d0d0d_100%)] p-4 shadow-[0_20px_50px_rgba(0,0,0,0.35)]"
                        >
                          <div className="mb-3 flex items-start justify-between gap-3">
                            <div className="flex min-w-0 items-center gap-3">
                              <div className="h-11 w-11 overflow-hidden rounded-xl border border-white/10 bg-white">
                                <img
                                  src={
                                    car?.provider?.logo ||
                                    car?.provider_logo ||
                                    "https://images.unsplash.com/photo-1556740749-887f6717d7e4?auto=format&fit=crop&w=120&q=80"
                                  }
                                  alt={providerName}
                                  className="h-full w-full object-cover"
                                />
                              </div>

                              <div className="min-w-0">
                                <h3 className="truncate text-sm font-semibold text-white">
                                  {providerName}
                                </h3>
                                <div className="mt-1 flex items-center gap-1 text-[11px] text-white/70">
                                  <span className="flex items-center gap-1 rounded-md bg-black px-1.5 py-0.5 text-[#f7cf6c]">
                                    <Star size={11} fill="currentColor" />
                                    <span className="font-semibold">{rating}</span>
                                  </span>
                                  <span>({reviews} Reviews)</span>
                                </div>
                              </div>
                            </div>

                            <span
                              className={`rounded-lg px-3 py-2 text-xs font-semibold ${
                                isAvailable
                                  ? "bg-[#dff7e9] text-[#2d7d46]"
                                  : "bg-[#f9d8df] text-[#b83d57]"
                              }`}
                            >
                              {isAvailable ? "Available" : "Booked"}
                            </span>
                          </div>

                          <div className="overflow-hidden rounded-[18px] border border-white/10 bg-white/5">
                            <img
                              src={image}
                              alt={title}
                              className="h-[220px] w-full object-cover"
                            />
                          </div>

                          <div className="mt-4 flex items-end justify-between gap-3">
                            <div className="min-w-0">
                              <h4 className="truncate text-2xl font-bold leading-tight text-white">
                                {title}
                              </h4>
                              <p className="mt-1 text-sm text-white/65">{subtitle}</p>
                            </div>

                            <div className="text-right">
                              <p className="text-3xl font-bold leading-none text-[#e5bb73]">
                                {price}
                              </p>
                              <p className="mt-1 text-sm text-white/65">
                                {priceUnit}
                              </p>
                            </div>
                          </div>

                          <button
                            type="button"
                            disabled={!isAvailable}
                            onClick={() =>
                              navigate("/chauffer-booking", {
                                state: { car },
                              })
                            }
                            className={`mt-4 h-12 w-full rounded-xl text-sm font-semibold transition ${
                              isAvailable
                                ? "bg-[#e5bb73] text-black hover:opacity-90"
                                : "cursor-not-allowed bg-white/80 text-black/50"
                            }`}
                          >
                            Book Now
                          </button>
                        </div>
                      );
                    })
                  )}
                </div>
              </div>
            </div>

            {/* RIGHT SIDE IMAGE */}
            <div className="relative min-h-[420px] lg:min-h-[980px]">
              <img
                src="https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=1200&q=80"
                alt="Chauffeur Search"
                className="absolute inset-0 h-full w-full object-cover"
              />

              <div className="absolute inset-0 bg-gradient-to-br from-black/85 via-black/65 to-[#1a1206]/80" />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(229,187,115,0.22),transparent_35%),radial-gradient(circle_at_bottom_right,rgba(229,187,115,0.12),transparent_30%)]" />

              <div className="relative z-10 flex h-full flex-col justify-end p-6 sm:p-8 lg:p-12">
                <div className="mb-5 inline-flex w-fit items-center gap-2 rounded-full border border-[#e5bb73]/30 bg-black/30 px-4 py-2 text-sm text-[#f1cf95] backdrop-blur-md">
                  <span className="h-2 w-2 rounded-full bg-[#e5bb73]" />
                  Chauffeur Search
                </div>

                <h1 className="max-w-[520px] text-3xl font-bold leading-tight sm:text-4xl xl:text-5xl">
                  Find Your Premium Chauffeur Car
                  <span className="block text-[#e5bb73]">Quickly & Easily</span>
                </h1>

                <p className="mt-4 max-w-[560px] text-sm leading-7 text-white/75 sm:text-base">
                  Search luxury chauffeur vehicles, filter by category, and book
                  trusted premium rides near your location with MMC.
                </p>

                <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <div className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-md">
                    <h4 className="font-semibold text-white">Premium Cars</h4>
                    <p className="mt-1 text-sm text-white/60">
                      Browse executive and luxury chauffeur vehicles.
                    </p>
                  </div>

                  <div className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-md">
                    <h4 className="font-semibold text-white">Trusted Drivers</h4>
                    <p className="mt-1 text-sm text-white/60">
                      Choose from verified chauffeur providers.
                    </p>
                  </div>

                  <div className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-md">
                    <h4 className="font-semibold text-white">Instant Booking</h4>
                    <p className="mt-1 text-sm text-white/60">
                      Compare options and book your ride fast.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ChauffeurSearch;