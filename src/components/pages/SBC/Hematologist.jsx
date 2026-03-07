import React from "react";
import { NavLink } from "react-router-dom";
import HematologistIcon from "../../../assets/dentist.png";

const Hematologist = () => {
  const menuItems = [
  { to: "/", label: "Hemophilias" },
  { to: "/", label: "Hodgkin's Lymphoma" },
  { to: "/", label: "Idiopathic Thrombocytopenic Purpura (ITP)" },
  { to: "/", label: "Leukemia" },
  { to: "/", label: "Lymphoma" },
  { to: "/", label: "Platelets disorder" },
  { to: "/", label: "Thalassemia" },
  { to: "/", label: "Toxoplasmosis" },
  { to: "/", label: "TTP" },
  { to: "/", label: "Anemia" },
  { to: "/", label: "Amyloidosis" },
  { to: "/", label: "Aplastic Anemia" },
  { to: "/", label: "Lung Lymphoma" },
  { to: "/", label: "Deep Vein Thrombosis (DVT)" },
  { to: "/", label: "Chronic Venous Thrombosis" },
];

  return (
    <div className="flex gap-10 ">
      <div className="ml-28">
        <div className="flex items-center mb-3 gap-1">
          <img
            src={HematologistIcon}
            alt="Hematologist"
            className="w-12 h-12"
          />
          <h4 className="text-[18px] text-[#000066] font-semibold">
            Hematologist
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

export default Hematologist;
