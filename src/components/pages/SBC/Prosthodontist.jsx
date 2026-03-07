import React from "react";
import { NavLink } from "react-router-dom";
import ProsthodontistIcon from "../../../assets/dentist.png";

const Prosthodontist = () => {
  const menuItems = [
    { to: "/", label: "Canine Teeth" },
    { to: "/", label: "Cavities" },
    { to: "/", label: "Dental Caries" },
    { to: "/", label: "Gingivitis" },
    { to: "/", label: "Gum Disease (Periodontal)" },
    { to: "/", label: "Jaw Joint Problems" },
    { to: "/", label: "Orofacial Pain" },
    { to: "/", label: "Periodontitis" },
    { to: "/", label: "TMJ Disorders" },
    { to: "/", label: "Tooth Decay" },
    { to: "/", label: "Toothache" },
  ];

  return (
    <div className="flex gap-10 ">
      <div className="ml-28">
        <div className="flex items-center mb-3 gap-1">
          <img
            src={ProsthodontistIcon}
            alt="Prosthodontist"
            className="w-12 h-12"
          />
          <h4 className="text-[18px] text-[#000066] font-semibold">
            Prosthodontist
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

export default Prosthodontist;
