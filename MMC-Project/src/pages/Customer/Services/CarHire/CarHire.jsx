import React, { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Bell,
  Search,
  SlidersHorizontal,
  MapPin,
  LocateFixed,
  Star,
} from "lucide-react";
import CustomerNavbar from "../../CustomerNavbar";
import Footer from "../../../../components/dashboard/Footer";
import Logo from "../../../../assets/logo-MMC.png";
import API from "../../../../api/client";

const CATEGORY_ID = "35f3a758-c66b-444e-83fb-9325a345e2db";
const ZONE_ID = "a1614dbe-4732-11ee-9702-dee6e8d77be4";

const chipOptions = ["All Cars", "Luxury", "SUV", "Budget Cars", "Sports"];

const CarHire = () => {
  const navigate = useNavigate();

  const [searchText, setSearchText] = useState("");
  const [postcode, setPostcode] = useState("");
  const [activeChip, setActiveChip] = useState("All Cars");
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);

  const getCarHireList = async () => {
    const token = localStorage.getItem("token");

    return API.get("/customer/car/list", {
      params: {
        category_id: CATEGORY_ID,
      },
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: "application/json",
        "Content-Type": "application/json",
        zoneid: ZONE_ID,
      },
    });
  };

  useEffect(() => {
    const fetchCars = async () => {
      try {
        setLoading(true);

        const res = await getCarHireList();
        console.log("CAR HIRE RESPONSE:", res?.data);

        const carData = Array.isArray(res?.data?.content?.data)
          ? res.data.content.data
          : [];

        setCars(carData);
      } catch (error) {
        console.error("Car hire fetch error:", error?.response?.data || error);
        setCars([]);
      } finally {
        setLoading(false);
      }
    };

    fetchCars();
  }, []);

  const filteredCars = useMemo(() => {
    let data = [...cars];

    if (searchText.trim()) {
      const query = searchText.toLowerCase();
      data = data.filter(
        (item) =>
          item?.brand?.toLowerCase().includes(query) ||
          item?.model?.toLowerCase().includes(query) ||
          item?.type?.name?.toLowerCase().includes(query) ||
          item?.address?.toLowerCase().includes(query) ||
          item?.preferred_areas?.toLowerCase().includes(query)
      );
    }

    if (postcode.trim()) {
      data = data.filter((item) =>
        String(item?.postcode || "")
          .toLowerCase()
          .includes(postcode.toLowerCase())
      );
    }

    if (activeChip === "SUV") {
      data = data.filter((item) =>
        `${item?.brand || ""} ${item?.model || ""}`.toLowerCase().includes("suv")
      );
    }

    if (activeChip === "Luxury") {
      data = data.filter((item) =>
        ["bmw", "audi", "mercedes", "jaguar", "land rover", "lexus"].some(
          (brand) =>
            `${item?.brand || ""} ${item?.model || ""}`
              .toLowerCase()
              .includes(brand)
        )
      );
    }

    if (activeChip === "Budget Cars") {
      data = data.filter((item) => Number(item?.daily_rate || 0) <= 100);
    }

    if (activeChip === "Sports") {
      data = data.filter((item) =>
        `${item?.brand || ""} ${item?.model || ""}`
          .toLowerCase()
          .includes("sport")
      );
    }

    return data;
  }, [cars, searchText, postcode, activeChip]);

  return (
    <div className="min-h-screen bg-[#05070b] text-white">
      <CustomerNavbar />

      <div className="mx-auto max-w-[1450px] px-4 pb-10 pt-24 sm:px-6 lg:px-8 lg:pt-28">
        {/* Top Header */}
        <div className="relative z-20 mb-6 flex items-center justify-between">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="flex h-12 w-12 items-center justify-center rounded-[18px] border border-white/10 bg-black/40 text-white/80 backdrop-blur-md transition hover:border-[#e5bb73]/30 hover:text-[#e5bb73]"
          >
            <ArrowLeft size={20} />
          </button>

          <img
            src={Logo}
            alt="MMC Logo"
            className="h-10 w-auto object-contain sm:h-12"
          />

          <button
            type="button"
            className="relative flex h-12 w-12 items-center justify-center rounded-[18px] border border-white/10 bg-black/40 text-white/80 backdrop-blur-md transition hover:border-[#e5bb73]/30 hover:text-[#e5bb73]"
          >
            <Bell size={20} />
            <span className="absolute right-3 top-3 h-2.5 w-2.5 rounded-full bg-red-500" />
          </button>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_400px] xl:grid-cols-[minmax(0,1fr)_500px]">
          {/* Left Side */}
          <div>
            {/* Search + Filter */}
            <div className="flex items-center gap-3 sm:gap-4">
              <div className="flex h-16 flex-1 items-center rounded-[24px] border border-white/10 bg-white/5 px-4 shadow-[0_0_30px_rgba(229,187,115,0.05)]">
                <Search size={22} className="text-[#e5bb73]" />
                <input
                  type="text"
                  placeholder="Search Car Brand, Model"
                  value={searchText}
                  onChange={(e) => setSearchText(e.target.value)}
                  className="h-full w-full bg-transparent px-4 text-base text-white outline-none placeholder:text-white/40"
                />
              </div>

              <button
                type="button"
                className="flex h-16 w-16 items-center justify-center rounded-[24px] border border-white/10 bg-white/5 text-white/80 transition hover:border-[#e5bb73]/30 hover:text-[#e5bb73]"
              >
                <SlidersHorizontal size={24} />
              </button>
            </div>

            {/* Postcode Box */}
            <div className="mt-6 rounded-[28px] bg-[#e5bb73] px-6 py-7 text-black shadow-[0_20px_60px_rgba(229,187,115,0.18)]">
              <h2 className="text-2xl font-bold sm:text-3xl">
                Where do you want to hire a car?
              </h2>

              <div className="mt-6 flex h-16 items-center rounded-[22px] border-2 border-black/70 bg-transparent px-4">
                <MapPin size={22} className="text-black" />
                <input
                  type="text"
                  placeholder="ENTER POSTCODE"
                  value={postcode}
                  onChange={(e) => setPostcode(e.target.value)}
                  className="h-full w-full bg-transparent px-4 text-lg font-semibold uppercase tracking-wide text-black outline-none placeholder:text-black/50"
                />
                <button
                  type="button"
                  className="text-black transition hover:scale-110"
                >
                  <LocateFixed size={24} />
                </button>
              </div>
            </div>

            {/* Chips */}
            <div className="mt-6 flex gap-4 overflow-x-auto pb-2">
              {chipOptions.map((chip) => (
                <button
                  key={chip}
                  type="button"
                  onClick={() => setActiveChip(chip)}
                  className={`whitespace-nowrap rounded-[20px] border px-6 py-3 text-lg transition ${
                    activeChip === chip
                      ? "border-[#e5bb73] bg-[#e5bb73] text-black"
                      : "border-white/15 bg-white/5 text-white/90"
                  }`}
                >
                  {chip}
                </button>
              ))}
            </div>

            {/* Cards */}
            <div className="mt-8 grid grid-cols-1 gap-6 xl:grid-cols-2">
              {loading ? (
                <div className="col-span-full rounded-[28px] border border-white/10 bg-white/5 p-8 text-center text-white/70">
                  Loading cars...
                </div>
              ) : filteredCars.length === 0 ? (
                <div className="col-span-full rounded-[28px] border border-white/10 bg-white/5 p-8 text-center text-white/70">
                  No cars found.
                </div>
              ) : (
                filteredCars.map((car) => {
                  const image =
                    car?.image_full_paths?.[0] ||
                    "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1200&q=80";

                  const title = car?.brand || car?.model || "Car";
                  const carType = car?.type?.name || "Vehicle";
                  const seatText = car?.seating_capacity
                    ? `${car.seating_capacity} Seater`
                    : "Seats N/A";
                  const transmission =
                    car?.transmission_type || "Transmission N/A";
                  const address =
                    car?.address ||
                    car?.preferred_areas ||
                    "Location not available";

                  const price =
                    Number(car?.daily_rate || 0) > 0
                      ? `£${Number(car.daily_rate).toFixed(2)}/day`
                      : Number(car?.hourly_rate || 0) > 0
                      ? `£${Number(car.hourly_rate).toFixed(2)}/hour`
                      : "Price on request";

                  return (
                    <div
                      key={car?.id}
                      className="overflow-hidden rounded-[32px] border border-white/10 bg-[linear-gradient(180deg,#111111_0%,#090909_100%)] p-5 shadow-[0_20px_50px_rgba(0,0,0,0.35)]"
                    >
                      <div className="relative overflow-hidden rounded-[24px]">
                        <span className="absolute left-4 top-4 z-10 inline-flex items-center gap-2 rounded-2xl bg-black/80 px-3 py-2 text-lg font-semibold text-white">
                          <Star size={16} fill="currentColor" />
                          4.8
                        </span>

                        <img
                          src={image}
                          alt={title}
                          className="h-[270px] w-full rounded-[24px] object-cover"
                        />
                      </div>

                      <div className="mt-5 flex items-start justify-between gap-3">
                        <div>
                          <h3 className="text-3xl font-bold capitalize text-white">
                            {title}
                          </h3>
                          {car?.manufacture_year && (
                            <p className="mt-1 text-sm text-white/45">
                              Year {car.manufacture_year}
                            </p>
                          )}
                        </div>

                        <p className="text-2xl font-bold text-[#e5bb73] sm:text-3xl">
                          {price}
                        </p>
                      </div>

                      <p className="mt-3 text-lg text-white/55">
                        {carType} | {seatText} | {transmission}
                      </p>

                      <div className="mt-3 flex items-center gap-2 text-white/60">
                        <MapPin size={18} className="shrink-0 text-[#e5bb73]" />
                        <span className="text-base">{address}</span>
                      </div>

                      <button
                        type="button"
                        onClick={() =>
                          navigate(`/car-hire/${car?.id}`, { state: car })
                        }
                        className="mt-6 h-16 w-full rounded-[22px] bg-[#e5bb73] text-2xl font-bold text-black transition hover:opacity-90"
                      >
                        View Details
                      </button>
                    </div>
                  );
                })
              )}
            </div>
          </div>

          {/* Right Side Hero Image */}
          <div className="hidden lg:block">
            <div className="sticky top-28 overflow-hidden rounded-[32px] border border-white/10 bg-white/5 p-2 shadow-[0_20px_60px_rgba(0,0,0,0.35)]">
              <div className="relative min-h-[420px] overflow-hidden rounded-[28px] lg:min-h-[760px]">
                <img
                  src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1200&q=80"
                  alt="Car Hire"
                  className="absolute inset-0 h-full w-full object-cover"
                />

                <div className="absolute inset-0 bg-gradient-to-br from-black/90 via-black/55 to-[#1a1206]/85" />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(229,187,115,0.24),transparent_35%),radial-gradient(circle_at_bottom_right,rgba(229,187,115,0.14),transparent_30%)]" />

                <div className="relative z-10 flex h-full flex-col justify-end p-6 sm:p-8 lg:p-10">
                  <div className="mb-5 inline-flex w-fit items-center gap-2 rounded-full border border-[#e5bb73]/30 bg-black/30 px-4 py-2 text-sm text-[#f1cf95] backdrop-blur-md">
                    <span className="h-2 w-2 rounded-full bg-[#e5bb73]" />
                    Car Hire Service
                  </div>

                  <h2 className="max-w-[520px] text-3xl font-bold leading-tight sm:text-4xl xl:text-5xl">
                    Hire Your Perfect Car
                    <span className="block text-[#e5bb73]">Quickly & Easily</span>
                  </h2>

                  <p className="mt-4 max-w-[560px] text-sm leading-7 text-white/75 sm:text-base">
                    Browse premium and budget-friendly cars, compare rental
                    prices, and choose the right vehicle for your journey with
                    MMC.
                  </p>

                  <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
                    <div className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-md">
                      <h4 className="font-semibold text-white">Best Prices</h4>
                      <p className="mt-1 text-sm text-white/60">
                        Compare affordable daily rental rates.
                      </p>
                    </div>

                    <div className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-md">
                      <h4 className="font-semibold text-white">Verified Cars</h4>
                      <p className="mt-1 text-sm text-white/60">
                        Choose from trusted providers and listings.
                      </p>
                    </div>

                    <div className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-md">
                      <h4 className="font-semibold text-white">Easy Booking</h4>
                      <p className="mt-1 text-sm text-white/60">
                        Book your preferred car in just a few taps.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
         
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default CarHire;