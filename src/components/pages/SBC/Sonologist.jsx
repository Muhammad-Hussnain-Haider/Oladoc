import React from "react";
import { NavLink } from "react-router-dom";
import SonologistIcon from "../../../assets/dentist.png";

const Sonologist = () => {
  const menuItems = [
    { to: "/", label: "Female Infertility" },
    { to: "/", label: "Fibroids" },
    { to: "/", label: "Menstruation Problems" },
    { to: "/", label: "Ovarian Cyst" },
    { to: "/", label: "Uro Gynae Cancer" },
    { to: "/", label: "Nausea" },
    { to: "/", label: "Typhoid Fever" },
    { to: "/", label: "Endometriosis" },
    { to: "/", label: "Gynaecological Tumors" },
    { to: "/", label: "Post Menopausal Bleeding" },
    { to: "/", label: "PreEclampsia" },
  ];

  return (
    <div className="flex gap-10 ">
      <div className="ml-28">
        <div className="flex items-center mb-3 gap-1">
          <img src={SonologistIcon} alt="Sonologist" className="w-12 h-12" />
          <h4 className="text-[18px] text-[#000066] font-semibold">
            Sonologist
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

export default Sonologist;
