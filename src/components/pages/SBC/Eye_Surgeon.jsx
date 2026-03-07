import React from "react";
import { NavLink } from "react-router-dom";
import Eye_SurgeonIcon from "../../../assets/dentist.png";
const Eye_Surgeon = () => {
  const menuItems = [
  { to: "/", label: "Blepharitis" },
  { to: "/", label: "Chalazion" },
  { to: "/", label: "Conjunctivitis" },
  { to: "/", label: "Diabetic Retinopathy" },
  { to: "/", label: "Diplopia" },
  { to: "/", label: "Dry Eye" },
  { to: "/", label: "Eye Allergy" },
  { to: "/", label: "Glaucoma" },
  { to: "/", label: "Macular Hole" },
  { to: "/", label: "Ocular Trauma" },
  { to: "/", label: "Red Eye" },
  { to: "/", label: "Retinal Detachment" },
  { to: "/", label: "Squint" },
  { to: "/", label: "Strabismus" },
  { to: "/", label: "Stye" },
  { to: "/", label: "Heart Burn" },
  { to: "/", label: "Osteoporosis" },
  { to: "/", label: "Diarrhea" },
  { to: "/", label: "GERD (Gastroesophageal Reflux Disease)" },
  { to: "/", label: "Nausea" },
  { to: "/", label: "Typhoid Fever" },
  { to: "/", label: "Flu" },
  { to: "/", label: "Respiratory Diseases" },
];

  return (
    <div className="ml-28">
      <div className="flex items-center mb-3 gap-1">
        <img
          src={Eye_SurgeonIcon}
          alt="Eye_Surgeon"
          className="w-12 h-12"
        />
        <h4 className="text-[18px] text-[#000066] font-semibold">
Eye Surgeon        </h4>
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

export default Eye_Surgeon;
