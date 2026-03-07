import React from "react";
import { NavLink } from "react-router-dom";
import ChiropractorIcon from "../../../assets/dentist.png";
const Chiropractor = () => {
  const menuItems = [
    { to: "/", label: "Chronic Fatigue" },
    { to: "/", label: "Fibromyalgia" },
    { to: "/", label: "Headaches" },
    { to: "/", label: "Musculoskeletal Problems" },
    { to: "/", label: "Sciatica" },
    { to: "/", label: "Car Accident Injuries" },
    { to: "/", label: "Chronic Pain" },
    { to: "/", label: "Herniated Disc" },
    { to: "/", label: "Hiatal Hernia" },
    { to: "/", label: "Migraine Headaches" },
  ];

  return (
    <div className="ml-28">
      <div className="flex items-center mb-3 gap-1">
        <img src={ChiropractorIcon} alt="Chiropractor" className="w-12 h-12" />
        <h4 className="text-[18px] text-[#000066] font-semibold">
          Chiropractor
        </h4>
      </div>

      <ul className=" mb-4 grid md:grid-cols-3 md:w-220 gap-8 font-semibold  border  border-gray-300 text-[#232426] p-6 bg-white">
        {menuItems.map((item, index) => (
          <li key={index}>
            <NavLink
              to={item.to}
              className="text-sm sm:text-[16px] text-[#000066]"
            >
              {item.label}
            </NavLink>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Chiropractor;
