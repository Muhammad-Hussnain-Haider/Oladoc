import React from "react";
import { NavLink } from "react-router-dom";
import UrologistIcon from "../../../assets/dentist.png";
const Urologist = () => {
  const menuItems = [
    { to: "/", label: "Male Urinary Incontinence" },
    { to: "/", label: "Peyronie's Disease" },
    { to: "/", label: "Prostate Disease" },
    { to: "/", label: "Male Infertility" },
    { to: "/", label: "Haematuria" },
    { to: "/", label: "Urinary Stones" },
    { to: "/", label: "Low Testosterone" },
    { to: "/", label: "Premature Ejaculation" },
    { to: "/", label: "Female Urinary Incontinence" },
    { to: "/", label: "Bedwetting" },
    { to: "/", label: "Bladder Diverticula" },
    { to: "/", label: "Bladder Prolapse" },
    { to: "/", label: "Blood In Urine" },
    { to: "/", label: "BPH" },
    { to: "/", label: "Burning Micturition" },
    { to: "/", label: "Enuresis" },
    { to: "/", label: "Epididysis" },
    { to: "/", label: "Hematuria" },
    { to: "/", label: "Hypospadias" },
    { to: "/", label: "Kidney Infection" },
    { to: "/", label: "Kidney Stone" },
    { to: "/", label: "Kidney Tumor" },
    { to: "/", label: "Penile Venous Leakage" },
    { to: "/", label: "Perineal Pain" },
    { to: "/", label: "Prostate Cancer" },
    { to: "/", label: "Prostate Enlargement" },
    { to: "/", label: "Prostatitis" },
    { to: "/", label: "Testicular Torsion" },
    { to: "/", label: "Tumors Of The Testes" },
    { to: "/", label: "Ureter Stones" },
    { to: "/", label: "Urethral Stricture" },
    { to: "/", label: "Urinary Bladder Cancer" },
    { to: "/", label: "Urinary Bladder Stone" },
    { to: "/", label: "Urinary Incontinence" },
    { to: "/", label: "Urinary Problems" },
    { to: "/", label: "Urinary Tract Infection" },
    { to: "/", label: "Urine Blockage" },
    { to: "/", label: "Varicocele" },
    { to: "/", label: "Cyst" },
    { to: "/", label: "Undescended Testicles" },
    { to: "/", label: "Male Sexual Dysfunction" },
    { to: "/", label: "Female Urinary Problems" },
    { to: "/", label: "Abscess" },
    { to: "/", label: "Urine Problems" },
    { to: "/", label: "Urinary Tract Infections (UTI)" },
    { to: "/", label: "Erectile Dysfunction" },
    { to: "/", label: "Hydrocele" },
    { to: "/", label: "General Urology" },
  ];

  return (
    <div className="ml-28">
      <div className="flex items-center mb-3 gap-1">
        <img src={UrologistIcon} alt="Urologist" className="w-12 h-12" />
        <h4 className="text-[18px] text-[#000066] font-semibold">Urologist</h4>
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

export default Urologist;
