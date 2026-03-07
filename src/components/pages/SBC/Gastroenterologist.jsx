import React from "react";
import { NavLink } from "react-router-dom";
import GastroenterologistIcon from "../../../assets/dentist.png";
const Gastroenterologist = () => {
  const menuItems = [
    { to: "/", label: "Acid Peptic Disease" },
    { to: "/", label: "Black Stools" },
    { to: "/", label: "Bloating" },
    { to: "/", label: "Diarrhea" },
    { to: "/", label: "Dyspepsia" },
    { to: "/", label: "Flatulence" },
    { to: "/", label: "Fissures" },
    { to: "/", label: "Gas" },
    { to: "/", label: "Gastric Ulcer" },
    { to: "/", label: "Gastroenteritis" },
    { to: "/", label: "GERD (Gastroesophageal Reflux Disease)" },
    { to: "/", label: "Heart Burn" },
    { to: "/", label: "Helicobacter Pylori Bacteria" },
    { to: "/", label: "Hemorrhoids" },
    { to: "/", label: "Hepatitis B" },
    { to: "/", label: "Hepatitis C" },
    { to: "/", label: "Hernia" },
    { to: "/", label: "Jaundice" },
    { to: "/", label: "Liver Diseases" },
    { to: "/", label: "Nausea" },
    { to: "/", label: "Pancreas Disease" },
    { to: "/", label: "Typhoid Fever" },
    { to: "/", label: "Abdomen Pain" },
    { to: "/", label: "Stomach Pain" },
    { to: "/", label: "Vomiting" },
    { to: "/", label: "Constipation" },
    { to: "/", label: "Indigestion" },
    { to: "/", label: "Hepatitis" },
    { to: "/", label: "Portal Hypertension" },
  ];

  return (
    <div className="ml-28">
      <div className="flex items-center mb-3 gap-1">
        <img
          src={GastroenterologistIcon}
          alt="Gastroenterologist"
          className="w-12 h-12"
        />
        <h4 className="text-[18px] text-[#000066] font-semibold">
          Gastroenterologist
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

export default Gastroenterologist;
