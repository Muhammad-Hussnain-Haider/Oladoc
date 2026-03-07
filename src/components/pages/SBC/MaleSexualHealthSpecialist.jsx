import React from "react";
import { NavLink } from "react-router-dom";
import MaleSexualHealthSpecialistIcon from "../../../assets/dentist.png";

const MaleSexualHealthSpecialist = () => {
  const menuItems = [
    { to: "/", label: "Erectile Dysfunction" },
    { to: "/", label: "Male Urinary Incontinence" },
    { to: "/", label: "Male Infertility" },
    { to: "/", label: "Low Testosterone" },
    { to: "/", label: "Premature Ejaculation" },
    { to: "/", label: "Female Infertility" },
    { to: "/", label: "Night Fall" },
    { to: "/", label: "Enuresis" },
    { to: "/", label: "Prostate Enlargement" },
    { to: "/", label: "Prostratitis" },
    { to: "/", label: "Urinary Incontinence" },
    { to: "/", label: "Urinary Tract Infection" },
    { to: "/", label: "Peyronie's Disease" },
    { to: "/", label: "Haematuria" },
    { to: "/", label: "Kidney Infection" },
    { to: "/", label: "Urinary Problems" },
    { to: "/", label: "Male Sexual Dysfunction" },
    { to: "/", label: "Prostate Disease" },
    { to: "/", label: "Urinary Stones" },
    { to: "/", label: "Cyst" },
    { to: "/", label: "Bladder Diverticula" },
    { to: "/", label: "Epidiasis" },
    { to: "/", label: "Hematuria" },
    { to: "/", label: "Penile Venous Leakage" },
    { to: "/", label: "Perineal Pain" },
    { to: "/", label: "Testicular Torsion" },
    { to: "/", label: "Urine Blockage" },
    { to: "/", label: "Varicocele" },
  ];

  return (
    <div className="flex gap-10 ">
      <div className="ml-28">
        <div className="flex items-center mb-3 gap-1">
          <img
            src={MaleSexualHealthSpecialistIcon}
            alt="MaleSexualHealthSpecialist"
            className="w-12 h-12"
          />
          <h4 className="text-[18px] text-[#000066] font-semibold">
            Male Sexual Health Specialist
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

export default MaleSexualHealthSpecialist;
