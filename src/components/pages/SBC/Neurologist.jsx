import React from "react";
import { NavLink } from "react-router-dom";
import NeurologistIcon from "../../../assets/dentist.png";

const Neurologist = () => {
  const menuItems = [
    { to: "/", label: "ALS" },
    { to: "/", label: "Autism" },
    { to: "/", label: "Dementia" },
    { to: "/", label: "Dizziness" },
    { to: "/", label: "Epilepsy" },
    { to: "/", label: "Facial Pain" },
    { to: "/", label: "Imbalance" },
    { to: "/", label: "Memory Loss" },
    { to: "/", label: "Meningitis" },
    { to: "/", label: "Migraine" },
    { to: "/", label: "Movement Disorders" },
    { to: "/", label: "Multiple Sclerosis (MS)" },
    { to: "/", label: "Neuro Psychiatric Disorders" },
    { to: "/", label: "Neurological Diseases" },
    { to: "/", label: "Neurological Issues" },
    { to: "/", label: "Neuromuscular Disorders" },
    { to: "/", label: "Parkinson's Disease" },
    { to: "/", label: "Progressive Supranuclear Palsy (PSP)" },
    { to: "/", label: "Seizures" },
    { to: "/", label: "Spinal Cord Issues" },
    { to: "/", label: "Stroke" },
    { to: "/", label: "Vertigo" },
    { to: "/", label: "Coma" },
    { to: "/", label: "Tuberous Sclerosis" },
    { to: "/", label: "Orthostatic Hypotension" },
    { to: "/", label: "Thoracic Outlet Syndrome" },
  ];

  return (
    <div className="flex gap-10 ">
      <div className="ml-28">
        <div className="flex items-center mb-3 gap-1">
          <img src={NeurologistIcon} alt="Neurologist" className="w-12 h-12" />
          <h4 className="text-[18px] text-[#000066] font-semibold">
            Neurologist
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

export default Neurologist;
