import React from "react";
import { NavLink } from "react-router-dom";
import Diabetes_CounsellorIcon from "../../../assets/dentist.png";
const Diabetes_Counsellor = () => {
  const menuItems = [
    { to: "/", label: "Diabetes Mellitus" },
    { to: "/", label: "Lack Of Growth" },
    { to: "/", label: "Metabolic Disorder" },
    { to: "/", label: "Metabolic Syndrome" },
  ];

  return (
    <div className="ml-28">
      <div className="flex items-center mb-3 gap-1">
        <img
          src={Diabetes_CounsellorIcon}
          alt="Diabetes_Counsellor"
          className="w-12 h-12"
        />
        <h4 className="text-[18px] text-[#000066] font-semibold">
          Diabetes Counsellor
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

export default Diabetes_Counsellor;
