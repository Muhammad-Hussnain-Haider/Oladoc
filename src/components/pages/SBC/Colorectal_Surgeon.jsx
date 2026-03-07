import React from "react";
import { NavLink } from "react-router-dom";
import Colorectal_SurgeonIcon from "../../../assets/dentist.png";
const Colorectal_Surgeon = () => {
  const menuItems = [
    { to: "/", label: "Acute Hives" },
    { to: "/", label: "Allergic Middle Ear Dysfunction" },
    { to: "/", label: "Allergic Nasal Polyposis" },
    { to: "/", label: "Allergic Rhinitis (Hay Fever)" },
    { to: "/", label: "Allergic Rhinosinusitis" },
    { to: "/", label: "Allergy to Medication" },
    { to: "/", label: "Anaphylaxis" },
    { to: "/", label: "Angioedema" },
    { to: "/", label: "Chronic cough" },
    { to: "/", label: "Churg Strauss Syndrome" },
    { to: "/", label: "DRESS - Drug Rash Eosinophilia Systemic Syndrome" },
    { to: "/", label: "Drug Allergy" },
    { to: "/", label: "Dust Allergy" },
    { to: "/", label: "Eosinophilic Esophagitis" },
    { to: "/", label: "Eosinophilic Gastroenteritis" },
    { to: "/", label: "Exercise-induced Bronchospasm" },
    { to: "/", label: "Food Allergy" },
    { to: "/", label: "Food Protein Enterocolitis (FPIES)" },
    { to: "/", label: "Food Protein Proctocolitis" },
    { to: "/", label: "Hiener's Syndrome" },
    { to: "/", label: "Histamine Toxicity" },
    { to: "/", label: "Hives" },
    { to: "/", label: "Hypersensitive Pneumonitis (HP)" },
    { to: "/", label: "Immunodeficiency Disorders" },
    { to: "/", label: "Insect Venom Allergy" },
    { to: "/", label: "Lactose Intolerance" },
    { to: "/", label: "Latex Allergy" },
    { to: "/", label: "Nose / Sinus Allergy" },
    { to: "/", label: "Penicillin Allergy" },
    { to: "/", label: "Pollen Allergy" },
    { to: "/", label: "Reactive Airway Disease" },
    { to: "/", label: "Respiratory Allergy" },
    { to: "/", label: "Skeeter Syndrome" },
    { to: "/", label: "Steven Johnson Syndrome" },
    { to: "/", label: "Systemic Mastocytosis" },
    { to: "/", label: "Toxic Epidermal Necrolysis" },
    { to: "/", label: "Vaccine Allergy" },
    { to: "/", label: "Vocal Cord Dysfunction" },
    { to: "/", label: "Allergies" },
  ];

  return (
    <div className="ml-28">
      <div className="flex items-center mb-3 gap-1">
        <img
          src={Colorectal_SurgeonIcon}
          alt="Colorectal_Surgeon"
          className="w-12 h-12"
        />
        <h4 className="text-[18px] text-[#000066] font-semibold">
          Colorectal Surgeon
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

export default Colorectal_Surgeon;
