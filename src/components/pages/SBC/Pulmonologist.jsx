import React from "react";
import { NavLink } from "react-router-dom";
import PulmonologistIcon from "../../../assets/dentist.png";

const Pulmonologist = () => {
  const menuItems = [
    { to: "/", label: "Tuberculosis" },
    { to: "/", label: "Acute Respiratory Distress Syndrome" },
    { to: "/", label: "Asthma" },
    { to: "/", label: "Atelectasis" },
    { to: "/", label: "Bronchial Asthma" },
    { to: "/", label: "Bronchiectasis" },
    { to: "/", label: "Bronchitis" },
    { to: "/", label: "Chronic Bronchitis" },
    { to: "/", label: "Chronic Obstructive Pulmonary Diseases (COPD)" },
    { to: "/", label: "Cystic Fibrosis" },
    { to: "/", label: "Embolism" },
    { to: "/", label: "Emphysema" },
    { to: "/", label: "Hypoxia" },
    { to: "/", label: "Interstitial Lung Disease (ILD)" },
    { to: "/", label: "Lung Cancer" },
    { to: "/", label: "Mucus Plug" },
    { to: "/", label: "Pulmonary Hypertension" },
    { to: "/", label: "Sarcoidosis" },
    { to: "/", label: "Cough" },
    { to: "/", label: "Coughing" },
    { to: "/", label: "Chest Infections" },
    { to: "/", label: "COPD" },
    { to: "/", label: "Pulmonary Embolism" },
  ];

  return (
    <div className="flex gap-10 ">
      <div className="ml-28">
        <div className="flex items-center mb-3 gap-1">
          <img
            src={PulmonologistIcon}
            alt="Pulmonologist"
            className="w-12 h-12"
          />
          <h4 className="text-[18px] text-[#000066] font-semibold">
            Pulmonologist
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

export default Pulmonologist;
