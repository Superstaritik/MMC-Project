import { useState, useEffect } from "react";
import {
  ChevronDown,
  Menu,
  X,
} from "lucide-react";
import { Link } from "react-router-dom";
import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import Logo from "../../assets/logo-MMC.png";

const Navbar = () => {
  const [show, setShow] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [openMenu, setOpenMenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showServices, setShowServices] = useState(false);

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

  const navLinks = [
    { name: "REGISTER AS A REPAIRER", path: "/login", hasDropdown: true },
    { name: "FAQS & SUPPORT", path: "/login", hasDropdown: true },
    { name: "CONTACT US", path: "/login" },
    { name: "ABOUT US", path: "/login" },
  ];
  

  const serviceItems = [
    { title: "Smart Repair", path: "/smart-services" },
    { title: "Modifications", path: "/modifications" },
    { title: "Tyre Fitter", path: "/tyre-fitter" },
    { title: "Chauffeur Service", path: "/chauffeur" },
    { title: "Book Valet", path: "/book-valet" },
    { title: "Car Hire", path: "/car-hire" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 w-full z-[100] transition-all duration-500 ${
        show ? "translate-y-0" : "-translate-y-full"
      } ${
        scrolled
          ? "bg-transparent backdrop-blur-xl border-b border-white/10 py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-[1800px] mx-auto flex items-center px-6 md:px-16">
        <Link to="/" className="relative z-50">
          <img
            src={Logo}
            className="h-14 md:h-14 w-auto transition-transform hover:scale-105"
            alt="logo"
          />
        </Link>

        <nav className="hidden lg:flex ml-auto items-center gap-8 text-[15px] font-medium tracking-wide relative">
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
              className="relative group flex items-center gap-1 text-white/80 hover:text-[#e5bb73] transition-colors"
            >
              {link.name}
              {link.hasDropdown && <ChevronDown size={16} />}
              <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-[#e5bb73] transition-all duration-300 group-hover:w-full"></span>
            </Link>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-4 ml-8">
          <Link
            to="/login"
            className="relative overflow-hidden rounded-md px-5 py-2.5 
            bg-gradient-to-b from-[#FAD293] to-[#CEA46B] 
            text-black font-semibold
            border border-[#CEA46B]/40
            hover:scale-105 hover:shadow-[0_0_20px_rgba(250,210,147,0.4)]
            transition duration-300"
          >
            <span className="relative z-10">GET QUOTES</span>
          </Link>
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
            className="fixed inset-0 bg-black h-screen w-full flex flex-col justify-center items-center gap-8 z-40 lg:hidden"
          >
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
                  className="text-3xl font-bold text-white hover:text-[#e5bb73] transition-colors"
                >
                  {link.name}
                </Link>
              </motion.div>
            ))}

            <Link
              to="/sign-in"
              onClick={() => setOpenMenu(false)}
              className="mt-2 rounded-xl bg-white px-8 py-3 text-black font-semibold"
            >
              Sign In
            </Link>

            <Link
              to="/touch"
              onClick={() => setOpenMenu(false)}
              className="bg-[#e5bb73] text-black px-8 py-3 rounded-xl font-semibold"
            >
              Get in Touch
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;