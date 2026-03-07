import React from "react";
import { NavLink } from "react-router-dom";
import Emergency_Medicine_SpecialistIcon from "../../../assets/dentist.png";

const Emergency_Medicine_Specialist = () => {
const menuItems = [
  { to: "/", label: "Coma" },
  { to: "/", label: "Acute Respiratory Distress Syndrome" },
  { to: "/", label: "Road Traffic Accident" },
];


  return (
    <div className="flex gap-10 ">
      <div className="ml-28">
        <div className="flex items-center mb-3 gap-1">
          <img
            src={Emergency_Medicine_SpecialistIcon}
            alt="Emergency_Medicine_Specialist"
            className="w-12 h-12"
          />
          <h4 className="text-[18px] text-[#000066] font-semibold">
            Emergency Medicine Specialist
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

export default Emergency_Medicine_Specialist;
