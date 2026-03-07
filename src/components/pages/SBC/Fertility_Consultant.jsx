import React from "react";
import { NavLink } from "react-router-dom";
import Fertility_ConsultantIcon from "../../../assets/dentist.png";

const Fertility_Consultant = () => {
  const menuItems = [
  { to: "/", label: "Female Infertility" },
  { to: "/", label: "Male Infertility" },
  { to: "/", label: "Fibroids" },
  { to: "/", label: "Gynaecological Tumors" },
  { to: "/", label: "High Risk Pregnancy" },
  { to: "/", label: "Miscarriage" },
  { to: "/", label: "Ovarian Cyst" },
  { to: "/", label: "Polycystic Ovary Syndrome (PCOS)" },
  { to: "/", label: "Pregnancy" },
  { to: "/", label: "Premature Ejaculation" },
  { to: "/", label: "Night Fall" },
];


  return (
    <div className="flex gap-10 ">
      <div className="ml-28">
        <div className="flex items-center mb-3 gap-1">
          <img
            src={Fertility_ConsultantIcon}
            alt="Fertility_Consultant"
            className="w-12 h-12"
          />
          <h4 className="text-[18px] text-[#000066] font-semibold">
            Fertility Consultant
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

export default Fertility_Consultant;
