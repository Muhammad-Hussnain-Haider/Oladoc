import React from "react";
import { NavLink } from "react-router-dom";
import dentistIcon from "../../../assets/dentist.png";
import Card from "./Card";

const Dentist = () => {
  const menuItems = [
    { to: "/", label: "Canine Teeth" },
    { to: "/", label: "Gingivitis" },
    { to: "/", label: "Orofacial pain" },
    { to: "/", label: "Tooth Decay" },
    { to: "/", label: "Cavities" },
    { to: "/", label: "Gum Disease (Periodontal)" },
    { to: "/", label: "Periodontitis" },
    { to: "/", label: "Toothache" },
    { to: "/", label: "Bruxism" },
    { to: "/", label: "Dental Caries" },
    { to: "/", label: "Jaw Joint Problems" },
    { to: "/", label: "TMJ Disorders" },
    { to: "/", label: "Dupuytren's Contracture (Hypodontia)" },
  ];

  return (
    <div className="flex gap-10 ">
      <div className="ml-28">
        <div className="flex items-center mb-3 gap-1">
          <img src={dentistIcon} alt="Dentist" className="w-12 h-12" />
          <h4 className="text-[18px] text-[#000066] font-semibold">Dentist</h4>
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

      {/* <Card /> */}
    </div>
  );
};

export default Dentist;
