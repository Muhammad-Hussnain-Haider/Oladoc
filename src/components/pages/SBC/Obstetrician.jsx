import React from "react";
import { NavLink } from "react-router-dom"; 
import ObstetricianIcon from "../../../assets/dentist.png";
const  Obstetrician= () => {
const menuItems = [
  { to: "/", label: "Amenorrhoea" },
  { to: "/", label: "Endometriosis" },
  { to: "/", label: "Female Infertility" },
  { to: "/", label: "Female Urinary Problems" },
  { to: "/", label: "Gynaecological Tumors" },
  { to: "/", label: "High Risk Pregnancy" },
  { to: "/", label: "Menstruation Problems" },
  { to: "/", label: "Miscarriage" },
  { to: "/", label: "Ovarian Cyst" },
  { to: "/", label: "Post Menopausal Bleeding" },
  { to: "/", label: "Pregnancy" },
  { to: "/", label: "Urinary Tract Infections (UTI)" },
  { to: "/", label: "Menopause" },
  { to: "/", label: "Ectopic Pregnancy" },
  { to: "/", label: "Fibroids" },
  { to: "/", label: "Polycystic Ovary Syndrome (PCOS)" },
  { to: "/", label: "PreEclampsia" },
  { to: "/", label: "Uro Gynae Cancer" },
  { to: "/", label: "Infectious Diseases" },
  { to: "/", label: "Aplastic Anemia" },
  { to: "/", label: "Blood Pressure" },
];


  return (
    <div className="ml-28">
      <div className="flex items-center mb-3 gap-1">
         <img src={ObstetricianIcon} alt="Obstetrician"  className="w-12 h-12"/> 
        <h4 className="text-[18px] text-[#000066] font-semibold">
          Obstetrician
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

export default Obstetrician;
