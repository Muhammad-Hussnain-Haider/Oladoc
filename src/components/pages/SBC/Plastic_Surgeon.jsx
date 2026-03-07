import React from "react";
import { NavLink } from "react-router-dom";
import Plastic_SurgeonIcon from "../../../assets/dentist.png";

const Plastic_Surgeon = () => {
  const menuItems = [
    { to: "/", label: "Moles" },
    { to: "/", label: "Facial Disfigurement" },
    { to: "/", label: "Benign Skin Tumors" },
    { to: "/", label: "Malignant Skin Tumors" },
    { to: "/", label: "Acne Scars" },
    { to: "/", label: "Benign And Malignant Skin Tumors" },
    { to: "/", label: "Skin Fungal Infections" },
    { to: "/", label: "Vitiligo" },
    { to: "/", label: "Warts" },
    { to: "/", label: "Skin Diseases" },
    { to: "/", label: "Skin Allergy" },
    { to: "/", label: "Acne" },
  ];

  return (
    <div className="flex gap-10 ">
      <div className="ml-28">
        <div className="flex items-center mb-3 gap-1">
          <img
            src={Plastic_SurgeonIcon}
            alt="Plastic_Surgeon"
            className="w-12 h-12"
          />
          <h4 className="text-[18px] text-[#000066] font-semibold">
            Plastic Surgeon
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

export default Plastic_Surgeon;
