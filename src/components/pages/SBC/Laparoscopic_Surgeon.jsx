import React from "react";
import { NavLink } from "react-router-dom";
import Laparoscopic_SurgeonIcon from "../../../assets/dentist.png";
const Laparoscopic_Surgeon = () => {
const menuItems = [
  { to: "/", label: "Cyst" },
  { to: "/", label: "Pilonidal Cysts" },
  { to: "/", label: "Pilonidal Sinus" },
  { to: "/", label: "Diabetic Foot" },
  { to: "/", label: "Piles" },
  { to: "/", label: "Nausea" },
  { to: "/", label: "Respiratory Diseases" },
  { to: "/", label: "Burns" },
  { to: "/", label: "Head Injury" },
  { to: "/", label: "Cleft Lip And Palate" },
  { to: "/", label: "Conjoined Twins" },
];

  return (
    <div className="ml-28">
      <div className="flex items-center mb-3 gap-1">
        <img src={Laparoscopic_SurgeonIcon} alt="Laparoscopic_Surgeon" className="w-12 h-12" />
        <h4 className="text-[18px] text-[#000066] font-semibold">
          Laparoscopic Surgeon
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

export default Laparoscopic_Surgeon;
