import React from "react";
import { NavLink } from "react-router-dom";
import ENT_SpecialistIcon from "../../../assets/dentist.png";
const ENT_Specialist = () => {
  const menuItems = [
    { to: "/", label: "Adenoids Problem (Children)" },
    { to: "/", label: "Allergic Rhinitis" },
    { to: "/", label: "Choking" },
    { to: "/", label: "Deviated Nasal Septum" },
    { to: "/", label: "Difficulty In Swallowing" },
    { to: "/", label: "Diphtheria" },
    { to: "/", label: "Dust Allergy" },
    { to: "/", label: "Dysphagia" },
    { to: "/", label: "Ear Drum Rupture" },
    { to: "/", label: "Ear Pain" },
    { to: "/", label: "Hay Fever" },
    { to: "/", label: "Head And Neck Infections" },
    { to: "/", label: "Nasal Injuries" },
    { to: "/", label: "Nasal Obstructions" },
    { to: "/", label: "Nasal Polyps" },
    { to: "/", label: "Pollen Allergy" },
    { to: "/", label: "Rhinitis" },
    { to: "/", label: "Sinus Infection" },
    { to: "/", label: "Sinusitis" },
    { to: "/", label: "Snoring In Children" },
    { to: "/", label: "Tonsillitis" },
    { to: "/", label: "Vertigo (Dizziness)" },
  ];

  return (
    <div className="ml-28">
      <div className="flex items-center mb-3 gap-1">
        <img
          src={ENT_SpecialistIcon}
          alt="ENT_Specialist"
          className="w-12 h-12"
        />
        <h4 className="text-[18px] text-[#000066] font-semibold">
          ENT Specialist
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

export default ENT_Specialist;
