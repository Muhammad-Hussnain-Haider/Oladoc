import React from "react";
import { NavLink } from "react-router-dom";
import NeurosurgeonIcon from "../../../assets/dentist.png";
const Neurosurgeon = () => {
  const menuItems = [
    { to: "/", label: "Aneurysm" },
    { to: "/", label: "Brain Hemorrhage" },
    { to: "/", label: "Brain Tumor" },
    { to: "/", label: "Cerebral Abscess" },
    { to: "/", label: "Cerebral Herniation" },
    { to: "/", label: "Degenerative Spine Diseases" },
    { to: "/", label: "Disc Rupture" },
    { to: "/", label: "Epilepsy" },
    { to: "/", label: "Fits" },
    { to: "/", label: "Head Trauma" },
    { to: "/", label: "Hydrocephalus" },
    { to: "/", label: "Pituitary Gland Tumor" },
    { to: "/", label: "Raised Intracranial Pressure" },
    { to: "/", label: "Sciatica" },
    { to: "/", label: "Seizures" },
    { to: "/", label: "Slip Disk" },
    { to: "/", label: "Spina Bifida" },
    { to: "/", label: "Spinal Cord Injury" },
    { to: "/", label: "Stroke" },
    { to: "/", label: "Transient Ischemic Attack (TIA)" },
    { to: "/", label: "Facial Pain" },
    { to: "/", label: "Memory Loss" },
    { to: "/", label: "Migraine" },
    { to: "/", label: "Multiple Sclerosis (MS)" },
    { to: "/", label: "Vertigo" },
    { to: "/", label: "Coma" },
  ];

  return (
    <div className="ml-28">
      <div className="flex items-center mb-3 gap-1">
        <img src={NeurosurgeonIcon} alt="Neurosurgeon" className="w-12 h-12" />
        <h4 className="text-[18px] text-[#000066] font-semibold">
          Neurosurgeon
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

export default Neurosurgeon;
