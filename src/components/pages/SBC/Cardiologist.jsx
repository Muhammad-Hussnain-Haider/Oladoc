import React from "react";
import { NavLink } from "react-router-dom";
import CardiologistIcon from "../../../assets/dentist.png";
const Cardiologist = () => {
  const menuItems = [
    { to: "/", label: "Angina" },
    { to: "/", label: "Arrhythmias" },
    { to: "/", label: "Atherosclerosis" },
    { to: "/", label: "Atrial Fibrillation" },
    { to: "/", label: "Cardiac Arrest" },
    { to: "/", label: "Cardiology Diseases" },
    { to: "/", label: "Cardiovascular Diseases" },
    { to: "/", label: "Heart Attack" },
    { to: "/", label: "Heart Diseases" },
    { to: "/", label: "Heart Failure" },
    { to: "/", label: "Hypertension" },
    { to: "/", label: "Ischemic Heart Disease" },
    { to: "/", label: "Myocardial Infarction (MI)" },
    { to: "/", label: "Palpitations" },
    { to: "/", label: "Pulmonary Edema" },
    { to: "/", label: "Rheumatic Heart Disease" },
    { to: "/", label: "Tachycardia" },
    { to: "/", label: "Blood Pressure" },
    { to: "/", label: "High Blood Pressure" },
    { to: "/", label: "Cholesterol Disorders" },
    { to: "/", label: "Cardiac Diseases" },
    { to: "/", label: "Orthostatic Hypotension" },
    { to: "/", label: "Pulmonary Embolism" },
    { to: "/", label: "Hyperlipidemia" },
    { to: "/", label: "Carotid Artery Disease" },
  ];

  return (
    <div className="ml-28">
      <div className="flex items-center mb-3 gap-1">
        <img src={CardiologistIcon} alt="Cardiologist" className="w-12 h-12" />
        <h4 className="text-[18px] text-[#000066] font-semibold">
          Cardiologist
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

export default Cardiologist;
