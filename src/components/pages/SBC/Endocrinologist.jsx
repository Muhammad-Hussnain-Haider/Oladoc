import React from "react";
import { NavLink } from "react-router-dom";
import EndocrinologistIcon from "../../../assets/dentist.png";

const Endocrinologist = () => {
  const menuItems = [
    { to: "/", label: "Addison's Disease" },
    { to: "/", label: "Cancers Of The Endocrine Gland" },
    { to: "/", label: "Cushing's Syndrome" },
    { to: "/", label: "Diabetes Insipidus" },
    { to: "/", label: "Diabetes Mellitus" },
    { to: "/", label: "Goiter" },
    { to: "/", label: "Hyperthyroidism" },
    { to: "/", label: "Hypoglycemia" },
    { to: "/", label: "Hypothyroidism" },
    { to: "/", label: "Lack Of Growth" },
    { to: "/", label: "Metabolic Disorder" },
    { to: "/", label: "Over Or Under Production Of Hormones" },
    { to: "/", label: "Thyroid Disease" },
    { to: "/", label: "Metabolic Syndrome" },
    { to: "/", label: "Gynaecomastia" },
    { to: "/", label: "Hyperlipidemia" },
    { to: "/", label: "Diabetic Vascular Disease" },
  ];

  return (
    <div className="flex gap-10 ">
      <div className="ml-28">
        <div className="flex items-center mb-3 gap-1">
          <img
            src={EndocrinologistIcon}
            alt="Endocrinologist"
            className="w-12 h-12"
          />
          <h4 className="text-[18px] text-[#000066] font-semibold">
            Endocrinologist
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

export default Endocrinologist;
