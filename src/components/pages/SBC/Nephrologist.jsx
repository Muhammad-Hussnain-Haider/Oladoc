import React from "react";
import { NavLink } from "react-router-dom";
import NephrologistIcon from "../../../assets/dentist.png";

const Nephrologist = () => {
  const menuItems = [
    { to: "/", label: "Acute Kidney Injury" },
    { to: "/", label: "Acute Renal Failure (ARF)" },
    { to: "/", label: "Chronic Kidney Disease" },
    { to: "/", label: "Chronic Renal Failure (CRF)" },
    { to: "/", label: "Electrolyte Imbalance" },
    { to: "/", label: "Glomerular Diseases" },
    { to: "/", label: "Hemolytic Uremic Syndrome (HUS)" },
    { to: "/", label: "Hyponatremia" },
    { to: "/", label: "Kidney Disease" },
    { to: "/", label: "Kidney Failure" },
    { to: "/", label: "Kidney Infections" },
    { to: "/", label: "Kidney Stones" },
    { to: "/", label: "Nephrotic Syndrome" },
    { to: "/", label: "Polycystic Kidney Disease (PKD)" },
    { to: "/", label: "Pyelonephritis" },
    { to: "/", label: "Diabetes Insipidus" },
    { to: "/", label: "Renal Failure" },
    { to: "/", label: "Renovascular Conditions" },
  ];

  return (
    <div className="flex gap-10 ">
      <div className="ml-28">
        <div className="flex items-center mb-3 gap-1">
          <img
            src={NephrologistIcon}
            alt="Nephrologist"
            className="w-12 h-12"
          />
          <h4 className="text-[18px] text-[#000066] font-semibold">
            Nephrologist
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

export default Nephrologist;
