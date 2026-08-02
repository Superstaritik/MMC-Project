import React, { useState } from "react";
import {
  Home,
  CalendarCheck,
  User,
  MessageCircle,
  ChevronDown,
  Clock,
  LoaderCircle,
  CheckCircle2,
  Siren,
} from "lucide-react";
import { NavLink } from "react-router-dom";

const CustomerSidebar = () => {
  const [openBooking, setOpenBooking] = useState(true);
  const [openEmergency, setOpenEmergency] = useState(false);
  const [openSidebar, setOpenSidebar] = useState(false);

  const mainLinks = [
    { name: "Home", path: "/customer-dashboard", icon: Home },
    { name: "Profile", path: "/profile", icon: User },
    { name: "Message", path: "/messages", icon: MessageCircle },
  ];

  const bookingLinks = [
    { name: "booking", path: "/booking/", icon: Clock },
    
  ];

  const emergencyLinks = [
    { name: "Emergency", path: "/emergency", icon: Siren },
  ];

  const linkClass = ({ isActive }) =>
    `flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-semibold transition ${
      isActive
        ? "bg-[#e5bb73] text-black shadow-lg shadow-[#e5bb73]/20"
        : "text-white/75 hover:bg-white/5 hover:text-[#e5bb73]"
    }`;

  return (
    <>
      <div
        className="fixed left-0 top-0 z-[70] h-full w-5"
        onMouseEnter={() => setOpenSidebar(true)}
      />

      <aside
        onMouseEnter={() => setOpenSidebar(true)}
        onMouseLeave={() => setOpenSidebar(false)}
        className={`fixed left-4 top-[92px] bottom-4 z-[80] w-[280px] overflow-y-auto rounded-2xl border border-white/10 bg-black/95 px-4 py-6 text-white shadow-2xl backdrop-blur-xl transition-all duration-300 ${
          openSidebar
            ? "translate-x-0 opacity-100 pointer-events-auto"
            : "-translate-x-[120%] opacity-0 pointer-events-none"
        }`}
      >
        <div className="mb-8 rounded-2xl border border-white/10 bg-white/5 p-4">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#e5bb73]">
            Customer
          </p>
          <h2 className="mt-2 text-2xl font-bold text-white">Dashboard</h2>
          <p className="mt-1 text-sm text-white/50">Manage your services</p>
        </div>

        <nav className="space-y-2">
          <NavLink to="/customer-dashboard" className={linkClass}>
            <Home size={19} />
            Home
          </NavLink>

            <NavLink to="/booking" className={linkClass}>
            <CalendarCheck size={19} />
            Booking
          </NavLink>
            <NavLink to="/emergency" className={linkClass}>
            <Siren size={19} />
            Emergency
          </NavLink>

        

          {mainLinks.slice(1).map((item) => {
            const Icon = item.icon;
            return (
              <NavLink key={item.name} to={item.path} className={linkClass}>
                <Icon size={19} />
                {item.name}
              </NavLink>
            );
          })}
        </nav>

        <div className="mt-8 rounded-2xl border border-[#e5bb73]/20 bg-[#e5bb73]/10 p-4">
          <p className="text-sm font-semibold text-[#e5bb73]">Need help?</p>
          <p className="mt-1 text-xs text-white/55">
            Track emergency work and bookings from one place.
          </p>
        </div>
      </aside>
    </>
  );
};

export default CustomerSidebar;