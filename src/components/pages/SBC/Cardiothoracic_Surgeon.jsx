import React from "react";
import { NavLink } from "react-router-dom";
import Cardiothoracic_SurgeonIcon from "../../../assets/dentist.png";
const Cardiothoracic_Surgeon = () => {
  const menuItems = [
    { to: "/", label: "Aorta Transaction" },
    { to: "/", label: "Aortic Dissection (Bleeding In The Aorta Walls)" },
    { to: "/", label: "Atrial Fibrillation" },
    { to: "/", label: "Congestive Heart Failure (Ineffective Heart Muscle)" },
    { to: "/", label: "Coronary Artery Disease (Artery Blockage)" },
    {
      to: "/",
      label: "Esophageal Cancer And Benign Conditions Of The Esophagus",
    },
    { to: "/", label: "Left Ventricular Aneurysm (Stretched Heart Muscle)" },
    { to: "/", label: "Lung Cancer" },
    { to: "/", label: "Mediastinal Tumors" },
    { to: "/", label: "Myocardial Infarction (Heart Attack)" },
    { to: "/", label: "Thoracic Aortic Aneurysm (Stretched Aorta In Chest)" },
    { to: "/", label: "Thoracoabdominal Aortic Aneurysm" },
    { to: "/", label: "Tracheal Stenosis" },
    { to: "/", label: "Tracheobronchial Cancer" },
    { to: "/", label: "Valvular Insufficiency (Leaking or Regurgitation)" },
    { to: "/", label: "Valvular Stenosis (Blocked Or Narrowed Valves)" },
    { to: "/", label: "Thoracic Aneurysm" },
    { to: "/", label: "Aortic Arch Conditions" },
  ];

  return (
    <div className="ml-28">
      <div className="flex items-center mb-3 gap-1">
        <img
          src={Cardiothoracic_SurgeonIcon}
          alt="Cardiothoracic_Surgeon"
          className="w-12 h-12"
        />
        <h4 className="text-[18px] text-[#000066] font-semibold">
          Cardiothoracic Surgeon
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

export default Cardiothoracic_Surgeon;
