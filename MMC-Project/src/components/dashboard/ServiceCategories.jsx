import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getCustomerCategories } from "../../api/mmcServices";

import smartRepairImg from "../../assets/services/smartRepair.png";
import modificationsImg from "../../assets/services/modification.png";
import tyreFitterImg from "../../assets/services/tyre.png";
import chauffeurServiceImg from "../../assets/services/chauffeur.png";
import bookValetImg from "../../assets/services/bookvalet.png";
import carHireImg from "../../assets/services/carhire.png";

const serviceMap = {
  "Bodywork Repairs": {
    image: smartRepairImg,
    path: "/smart-services",
  },
  Modifications: {
    image: modificationsImg,
    path: "/modifications",
  },
  "Tyre Fittings": {
    image: tyreFitterImg,
    path: "/tyre-fitter",
  },
  chauffeur: {
    image: chauffeurServiceImg,
    path: "/chauffeur",
  },
  "Valet / Detailing": {
    image: bookValetImg,
    path: "/book-valet",
  },
  "Car Hire": {
    image: carHireImg,
    path: "/car-hire",
  },
};

const ServiceCategories = () => {
  const navigate = useNavigate();
  const [services, setServices] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await getCustomerCategories(10, 1);
        const apiData = res?.data?.content?.data || [];

        const formatted = apiData.map((item) => {
          const mapped = serviceMap[item.name] || {};

          return {
            id: item.id,
            title: item.name,
            desc:
              item.description ||
              "Explore premium vehicle services tailored for your needs.",
            image: mapped.image || smartRepairImg,
            path: mapped.path || "/customer-dashboard",
          };
        });

        setServices(formatted);
      } catch (error) {
        console.error("API error:", error);
      }
    };

    fetchData();
  }, []);

  return (
    <section className="bg-[radial-gradient(circle_at_100%_100%,rgba(254,190,88,0.34)_0%,rgba(0,0,0,0.9)_0%,#000_100%)] px-4 py-20 text-white">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-bold md:text-5xl">
            Quick Service <span className="text-[#FAD293]">Categories</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-white/60">
            Choose from our most popular car care services designed for comfort,
            performance and convenience.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((item) => (
            <div
              key={item.id}
              onClick={() =>
                navigate(item.path, {
                  state: {
                    categoryId: item.id,
                    categoryName: item.title,
                  },
                })
              }
              className="cursor-pointer rounded-2xl border border-white/10 bg-white/5 p-6 text-center backdrop-blur-md transition duration-300 hover:-translate-y-1 hover:border-[#FAD293]/40"
            >
              <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-2xl bg-gradient-to-b from-[#FAD293] to-[#CEA46B] p-4 shadow-md">
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-full w-full object-contain"
                />
              </div>

              <h3 className="mt-5 text-xl font-semibold">{item.title}</h3>
              <p className="mt-3 text-sm leading-6 text-white/60">{item.desc}</p>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  navigate(item.path, {
                    state: {
                      categoryId: item.id,
                      categoryName: item.title,
                    },
                  });
                }}
                className="mt-5 font-medium text-[#FAD293] hover:underline"
              >
                Explore Service
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServiceCategories;