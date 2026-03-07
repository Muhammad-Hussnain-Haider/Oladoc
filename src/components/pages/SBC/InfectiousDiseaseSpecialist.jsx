import React from "react";
import { NavLink } from "react-router-dom";
import InfectiousDiseaseSpecialistIcon from "../../../assets/dentist.png";

const InfectiousDiseaseSpecialist = () => {
  const menuItems = [
    { to: "/", label: "AIDS" },
    { to: "/", label: "Syphilis" },
    { to: "/", label: "Dengue" },
    { to: "/", label: "Infectious Diseases" },
    { to: "/", label: "Chicken Pox" },
    { to: "/", label: "Herpes" },
    { to: "/", label: "Meningitis" },
    { to: "/", label: "Musculoskeletal Infection" },
    { to: "/", label: "Enteric Fever" },
  ];

  return (
    <div className="flex gap-10 ">
      <div className="ml-28">
        <div className="flex items-center mb-3 gap-1">
          <img
            src={InfectiousDiseaseSpecialistIcon}
            alt="InfectiousDiseaseSpecialist"
            className="w-12 h-12"
          />
          <h4 className="text-[18px] text-[#000066] font-semibold">
            Infectious Disease Specialist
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

export default InfectiousDiseaseSpecialist;
