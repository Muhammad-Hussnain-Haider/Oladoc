import React from "react";
import { NavLink } from "react-router-dom";
import Cosmetic_DentistIcon from "../../../assets/dentist.png";

const Cosmetic_Dentist = () => {
  const menuItems = [
    { to: "/", label: "Canine Teeth" },
    { to: "/", label: "Jaw Joint Problems" },
    { to: "/", label: "Toothache" },
    { to: "/", label: "Cavities" },
    { to: "/", label: "Dental Caries" },
    { to: "/", label: "Tooth Decay" },
  ];

  return (
    <div className="flex gap-10 ">
      <div className="ml-28">
        <div className="flex items-center mb-3 gap-1">
          <img
            src={Cosmetic_DentistIcon}
            alt="Cosmetic_Dentist"
            className="w-12 h-12"
          />
          <h4 className="text-[18px] text-[#000066] font-semibold">
            Cosmetic Dentist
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

export default Cosmetic_Dentist;
