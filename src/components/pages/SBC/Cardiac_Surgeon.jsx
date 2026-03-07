import React from "react";
import { NavLink } from "react-router-dom";
import Cardiac_SurgeonIcon from "../../../assets/dentist.png";

const Cardiac_Surgeon = () => {
const menuItems = [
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
  { to: "/", label: "Tachycardia" },
];

  return (
    <div className="flex gap-10 ">
      <div className="ml-28">
        <div className="flex items-center mb-3 gap-1">
          <img
            src={Cardiac_SurgeonIcon}
            alt="Cardiac_Surgeon"
            className="w-12 h-12"
          />
          <h4 className="text-[18px] text-[#000066] font-semibold">
            Cardiac Surgeon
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

export default Cardiac_Surgeon;
