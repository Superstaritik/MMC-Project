import { useState, useEffect } from "react";
import {
  ChevronDown,
  Menu,
  X,
  Bell,
  Search,
  User,
  LogOut,
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import Logo from "../../assets/logo-MMC.png";

const CustomerNavbar = () => {
  const navigate = useNavigate();

  const [show, setShow] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [openMenu, setOpenMenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showServices, setShowServices] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [searchText, setSearchText] = useState("");
  const [loggedInUser, setLoggedInUser] = useState(null);

  const navLinks = [
    { name: "REGISTER AS A REPAIRER", path: "", hasDropdown: true },
    { name: "CUSTOMER DASHBOARD", path: "/customer-dashboard" },
    { name: "FAQS & SUPPORT", path: "", hasDropdown: true },
    { name: "CONTACT US", path: "" },
    { name: "ABOUT US", path: "" },
    { name: "SETTINGS", path: "" },
  ];

  const serviceItems = [
    { title: "Smart Repair", path: "/smart-services" },
    { title: "Modifications", path: "/modifications" },
    { title: "Tyre Fitter", path: "/tyre-fitter" },
    { title: "Chauffeur Service", path: "/chauffeur" },
    { title: "Book Valet", path: "/book-valet" },
    { title: "Car Hire", path: "/car-hire" },
  ];

  const handleScroll = () => {
    const currentScrollY = window.scrollY;
    setScrolled(currentScrollY > 20);

    if (currentScrollY > lastScrollY && currentScrollY > 100) {
      setShow(false);
    } else {
      setShow(true);
    }

    setLastScrollY(currentScrollY);
  };

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

useEffect(() => {
  const token = localStorage.getItem("token");
  const userData =
    localStorage.getItem("mmc_user") || localStorage.getItem("user");

  if (!token) {
    setLoggedInUser(null);
    return;
  }

  if (userData) {
    try {
      const parsedUser = JSON.parse(userData);
      setLoggedInUser(parsedUser);
    } catch (error) {
      console.error("User parse error:", error);
      setLoggedInUser({ first_name: "User" });
    }
  } else {
    setLoggedInUser({ first_name: "User" });
  }
}, []);

const handleLogout = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
  localStorage.removeItem("mmc_user");
  localStorage.removeItem("mmc_role");
  localStorage.removeItem("zone_id");

  setLoggedInUser(null);
  setShowUserMenu(false);
  setOpenMenu(false);
  navigate("/login");
};

  const handleSearch = (e) => {
    e.preventDefault();
    console.log("Searching for:", searchText);
  };

  const userName =
  loggedInUser?.name ||
  loggedInUser?.full_name ||
  loggedInUser?.username ||
  loggedInUser?.customer_name ||
  loggedInUser?.provider_name ||
  loggedInUser?.first_name ||
  "User";

  const userEmail =
    loggedInUser?.email ||
    loggedInUser?.user_email ||
    loggedInUser?.customer_email ||
    loggedInUser?.provider_email ||
    "";

  return (
    <header
      className={`fixed top-0 left-0 w-full z-[100] transition-all duration-500 ${
        show ? "translate-y-0" : "-translate-y-full"
      } ${
        scrolled
          ? "bg-transparent backdrop-blur-xl border-b border-white/10 py-3"
          : "bg-transparent py-3"
      }`}
    >
      <div className="max-w-[1800px] mx-auto flex items-center px-4 md:px-8 xl:px-16 gap-4">
        <Link to="/" className="relative z-50 shrink-0">
          <img
            src={Logo}
            className="h-12 md:h-14 w-auto transition-transform hover:scale-105"
            alt="logo"
          />
        </Link>

        <nav className="hidden lg:flex items-center gap-3 text-[15px] font-medium tracking-wide relative ml-6">
          <div
            className="relative"
            onMouseEnter={() => setShowServices(true)}
            onMouseLeave={() => setShowServices(false)}
          >
            <button
              type="button"
              className="relative group flex items-center gap-1 text-white/80 hover:text-[#e5bb73] transition-colors"
            >
              SERVICES
              <ChevronDown
                size={16}
                className={`transition-transform duration-300 ${
                  showServices ? "rotate-180" : ""
                }`}
              />
              <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-[#e5bb73] transition-all duration-300 group-hover:w-full"></span>
            </button>

            <AnimatePresence>
              {showServices && (
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 12 }}
                  transition={{ duration: 0.2 }}
                  className="absolute left-0 top-[38px] min-w-[260px] rounded-2xl border border-white/10 bg-black/95 backdrop-blur-xl shadow-2xl overflow-hidden"
                >
                  <div className="py-3">
                    {serviceItems.map((item) => (
                      <Link
                        key={item.title}
                        to={item.path}
                        className="block px-5 py-3 text-white/80 hover:text-[#e5bb73] hover:bg-white/5 transition-colors"
                      >
                        {item.title}
                      </Link>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className="relative group flex items-center gap-1 text-white/80 hover:text-[#e5bb73] transition-colors whitespace-nowrap"
            >
              {link.name}
              {link.hasDropdown && <ChevronDown size={16} />}
              <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-[#e5bb73] transition-all duration-300 group-hover:w-full"></span>
            </Link>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-2 ml-8">
          <form
            onSubmit={handleSearch}
            className="flex items-center h-11 w-[250px] rounded-full border border-white/10 bg-white/5 backdrop-blur-md overflow-hidden"
          >
            <Search size={18} className="ml-4 text-white/50" />
            <input
              type="text"
              placeholder="Search services..."
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              className="w-full h-full bg-transparent px-3 text-sm text-white outline-none placeholder:text-white/40"
            />
          </form>

          <button
            type="button"
            className="relative flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/80 hover:text-[#e5bb73] hover:border-[#e5bb73]/30 transition"
          >
            <Bell size={20} />
            <span className="absolute top-2 right-2 h-2.5 w-2.5 rounded-full bg-red-500"></span>
          </button>

          {loggedInUser ? (
            <div className="relative">
              <button
                type="button"
                onClick={() => setShowUserMenu(!showUserMenu)}
                className="flex items-center gap-1 rounded-full border border-white/10 bg-white/5 px-3 py-2 text-white hover:border-[#e5bb73]/30 transition"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-b from-[#FAD293] to-[#CEA46B] text-black font-bold">
                  {userName?.charAt(0)?.toUpperCase() || "U"}
                </div>

                <div className="text-left leading-tight">
                  <p className="text-sm font-semibold text-white">{userName}</p>
                  <p className="text-xs text-white/50">
                    {userEmail || "Logged In"}
                  </p>
                </div>

                <ChevronDown size={16} className="text-white/70" />
              </button>

              <AnimatePresence>
                {showUserMenu && (
                  <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 12 }}
                    transition={{ duration: 0.2 }}
                    className="absolute right-0 top-[58px] w-[240px] rounded-2xl border border-white/10 bg-black/95 backdrop-blur-xl shadow-2xl overflow-hidden"
                  >
                    <div className="border-b border-white/10 px-4 py-4">
                      <p className="text-sm font-semibold text-white">{userName}</p>
                      <p className="text-xs text-white/50 mt-1">
                        {userEmail || "No email found"}
                      </p>
                    </div>

                    <Link
                      to="/profile"
                      onClick={() => setShowUserMenu(false)}
                      className="flex items-center gap-3 px-4 py-3 text-white/80 hover:text-[#e5bb73] hover:bg-white/5 transition"
                    >
                      <User size={18} />
                      My Profile
                    </Link>

                    <button
                      type="button"
                      onClick={handleLogout}
                      className="flex w-full items-center gap-3 px-4 py-3 text-left text-red-400 hover:bg-white/5 transition"
                    >
                      <LogOut size={18} />
                      Logout
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ) : (
            <div className="flex items-center gap-3">
              <Link
                to="/login"
                className="rounded-xl bg-[#e5bb73] px-5 py-2.5 font-semibold text-black transition hover:opacity-90"
              >
                Login
              </Link>

              <Link
                to="/customer-signup"
                className="rounded-xl border border-white/15 px-5 py-2.5 text-white hover:border-[#e5bb73]/40 hover:text-[#e5bb73] transition"
              >
                Register
              </Link>
            </div>
          )}
        </div>

        <button
          className="lg:hidden relative z-50 p-2 text-white ml-auto"
          onClick={() => setOpenMenu(!openMenu)}
        >
          {openMenu ? <X size={30} /> : <Menu size={30} />}
        </button>
      </div>

      <AnimatePresence>
        {openMenu && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed inset-0 bg-black h-screen w-full flex flex-col justify-center items-center gap-8 z-40 lg:hidden px-6"
          >
            <form
              onSubmit={handleSearch}
              className="flex items-center h-12 w-full max-w-md rounded-full border border-white/10 bg-white/5 overflow-hidden"
            >
              <Search size={18} className="ml-4 text-white/50" />
              <input
                type="text"
                placeholder="Search services..."
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
                className="w-full h-full bg-transparent px-3 text-sm text-white outline-none placeholder:text-white/40"
              />
            </form>

            {loggedInUser ? (
              <div className="w-full max-w-md rounded-2xl border border-white/10 bg-white/5 p-4 text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-b from-[#FAD293] to-[#CEA46B] text-black font-bold text-xl">
                  {userName?.charAt(0)?.toUpperCase() || "U"}
                </div>
                <p className="mt-3 text-lg font-semibold text-white">{userName}</p>
                <p className="text-sm text-white/50">
                  {userEmail || "No email found"}
                </p>

                <div className="mt-4 flex flex-col gap-3">
                  <Link
                    to="/profile"
                    onClick={() => setOpenMenu(false)}
                    className="rounded-xl bg-white text-black px-6 py-3 font-semibold"
                  >
                    View Profile
                  </Link>

                  <button
                    type="button"
                    onClick={handleLogout}
                    className="rounded-xl bg-[#e5bb73] text-black px-6 py-3 font-semibold"
                  >
                    Logout
                  </button>
                </div>
              </div>
            ) : (
              <div className="w-full max-w-md flex flex-col gap-3">
                <Link
                  to="/login"
                  onClick={() => setOpenMenu(false)}
                  className="rounded-xl bg-white px-6 py-3 text-center text-black font-semibold"
                >
                  Login
                </Link>

                <Link
                  to="/customer-signup"
                  onClick={() => setOpenMenu(false)}
                  className="rounded-xl bg-[#e5bb73] px-6 py-3 text-center text-black font-semibold"
                >
                  Register
                </Link>
              </div>
            )}

            <div className="flex flex-col items-center gap-4">
              <p className="text-3xl font-bold text-white">SERVICES</p>
              {serviceItems.map((item) => (
                <Link
                  key={item.title}
                  to={item.path}
                  onClick={() => setOpenMenu(false)}
                  className="text-lg text-white/80 hover:text-[#e5bb73] transition-colors"
                >
                  {item.title}
                </Link>
              ))}
            </div>

            {navLinks.map((link, index) => (
              <motion.div
                key={link.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index }}
              >
                <Link
                  to={link.path}
                  onClick={() => setOpenMenu(false)}
                  className="text-2xl font-bold text-white hover:text-[#e5bb73] transition-colors"
                >
                  {link.name}
                </Link>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default CustomerNavbar;