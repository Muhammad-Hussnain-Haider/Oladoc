import React from "react";
import { NavLink } from "react-router-dom";
import Hypertension_SpecialistIcon from "../../../assets/dentist.png";

const Hypertension_Specialist = () => {
  const menuItems = [
    { to: "/", label: "Dyspepsia" },
    { to: "/", label: "Typhoid Fever" },
    { to: "/", label: "Blood Pressure" },
    { to: "/", label: "High Blood Pressure" },
  ];

  return (
    <div className="flex gap-10 ">
      <div className="ml-28">
        <div className="flex items-center mb-3 gap-1">
          <img
            src={Hypertension_SpecialistIcon}
            alt="Hypertension_Specialist"
            className="w-12 h-12"
          />
          <h4 className="text-[18px] text-[#000066] font-semibold">
            Hypertension Specialist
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
    </div>
  );
};

export default Hypertension_Specialist;
