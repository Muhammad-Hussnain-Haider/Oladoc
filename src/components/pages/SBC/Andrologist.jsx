import React from "react";
import { NavLink } from "react-router-dom";
import AndrologistIcon from "../../../assets/dentist.png";

const Andrologist = () => {
  const menuItems = [
    { to: "/", label: "Erectile Dysfunction" },
    { to: "/", label: "Haematuria" },
    { to: "/", label: "Low Testosterone" },
    { to: "/", label: "Male Infertility" },
    { to: "/", label: "Male Urinary Incontinence" },
    { to: "/", label: "Peyronie's Disease" },
    { to: "/", label: "Premature Ejaculation" },
    { to: "/", label: "Prostate Disease" },
    { to: "/", label: "Urinary Stones" },
    { to: "/", label: "Cyst" },
    { to: "/", label: "Night Fall" },
    { to: "/", label: "Bladder Diverticula" },
    { to: "/", label: "Enuresis" },
    { to: "/", label: "Epidiasis" },
    { to: "/", label: "Hematuria" },
    { to: "/", label: "Kidney Infection" },
    { to: "/", label: "Male Sexual Dysfunction" },
    { to: "/", label: "Penile Venous Leakage" },
    { to: "/", label: "Perineal Pain" },
    { to: "/", label: "Prostate Enlargement" },
    { to: "/", label: "Prostratitis" },
    { to: "/", label: "Testicular Torsion" },
    { to: "/", label: "Urinary Incontinence" },
    { to: "/", label: "Urinary Problems" },
    { to: "/", label: "Urinary Tract Infection" },
    { to: "/", label: "Urine Blockage" },
    { to: "/", label: "Varicocele" },
    { to: "/", label: "Sexual Dysfunction" },
  ];

  return (
    <div className="flex gap-10 ">
      <div className="ml-28">
        <div className="flex items-center mb-3 gap-1">
          <img src={AndrologistIcon} alt="Andrologist" className="w-12 h-12" />
          <h4 className="text-[18px] text-[#000066] font-semibold">
            Andrologist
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

export default Andrologist;
