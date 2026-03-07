import React from "react";
import { NavLink } from "react-router-dom";
import Pediatric_NutritionistIcon from "../../../assets/dentist.png";
const Pediatric_Nutritionist = () => {
  const menuItems = [
    { to: "/", label: "Eating Disorders" },
    { to: "/", label: "Obesity" },
  ];

  return (
    <div className="ml-28">
      <div className="flex items-center mb-3 gap-1">
        <img src={Pediatric_NutritionistIcon} alt="Pediatric_Nutritionist" className="w-12 h-12" />
        <h4 className="text-[18px] text-[#000066] font-semibold">
          Pediatric Nutritionist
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

export default Pediatric_Nutritionist;
