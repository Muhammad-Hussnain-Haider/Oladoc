import React from "react";
import { NavLink } from "react-router-dom";
import Family_PhysicianIcon from "../../../assets/dentist.png";
const Family_Physician = () => {
  const menuItems = [
    { to: "/", label: "Constipation" },
    { to: "/", label: "Allergic Rhinitis" },
    { to: "/", label: "Allergies" },
    { to: "/", label: "Heart Burn" },
    { to: "/", label: "Obesity" },
    { to: "/", label: "Lack Of Growth" },
    { to: "/", label: "Cold And Influenza" },
    { to: "/", label: "Abdominal Pain" },
    { to: "/", label: "Bloating" },
    { to: "/", label: "Dyspepsia" },
    { to: "/", label: "Flatulence" },
    { to: "/", label: "Gas" },
    { to: "/", label: "GERD (Gastroesophageal Reflux Disease)" },
    { to: "/", label: "Helicobacter Pylori Bacteria" },
    { to: "/", label: "Nausea" },
    { to: "/", label: "Pneumonia" },
    { to: "/", label: "Typhoid Fever" },
    { to: "/", label: "Back Ache" },
    { to: "/", label: "Blood Pressure" },
    { to: "/", label: "Bruise" },
    { to: "/", label: "Common Cold" },
    { to: "/", label: "Cough" },
    { to: "/", label: "Fatigue" },
    { to: "/", label: "Fever" },
    { to: "/", label: "Flu" },
    { to: "/", label: "Muscle Aches" },
    { to: "/", label: "Respiratory Diseases" },
    { to: "/", label: "Vomiting" },
    { to: "/", label: "Dengue" },
    { to: "/", label: "Diarrhea" },
  ];

  return (
    <div className="ml-28">
      <div className="flex items-center mb-3 gap-1">
        <img
          src={Family_PhysicianIcon}
          alt="Family_Physician"
          className="w-12 h-12"
        />
        <h4 className="text-[18px] text-[#000066] font-semibold">
          Family Physician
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

export default Family_Physician;
