import React from "react";
import { NavLink } from "react-router-dom";
import DermatologistIcon from "../../../assets/dentist.png";
const Dermatologist = () => {
  const menuItems = [
    { to: "/", label: "Acne" },
    { to: "/", label: "Acne Scars" },
    { to: "/", label: "Benign And Malignant Skin Tumors" },
    { to: "/", label: "Eczema" },
    { to: "/", label: "Herpes" },
    { to: "/", label: "Moles" },
    { to: "/", label: "Psoriasis" },
    { to: "/", label: "Scabies" },
    { to: "/", label: "Skin Diseases" },
    { to: "/", label: "Skin Fungal Infections" },
    { to: "/", label: "Vitiligo" },
    { to: "/", label: "Warts" },
    { to: "/", label: "Skin Allergy" },
    { to: "/", label: "Itching" },
    { to: "/", label: "Ingrown Toe Nail" },
    { to: "/", label: "Skin Rashes" },
    { to: "/", label: "Contact Dermatitis" },
    { to: "/", label: "Venous Ulcerations" },
  ];

  return (
    <div className="ml-28">
      <div className="flex items-center mb-3 gap-1">
        <img
          src={DermatologistIcon}
          alt="Dermatologist"
          className="w-12 h-12"
        />
        <h4 className="text-[18px] text-[#000066] font-semibold">
         Dermatologist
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

export default Dermatologist;
