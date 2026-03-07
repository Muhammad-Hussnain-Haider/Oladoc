import React from "react";
import { NavLink } from "react-router-dom";
import OncologistIcon from "../../../assets/dentist.png";

const Oncologist = () => {
  const menuItems = [
    { to: "/", label: "Basal Cell Carcinoma" },
    { to: "/", label: "Blood Malignancy" },
    { to: "/", label: "Bone Cancer" },
    { to: "/", label: "Brain Tumor" },
    { to: "/", label: "Breast Cancer" },
    { to: "/", label: "Cervical Cancer" },
    { to: "/", label: "Gastrintestinal Tumors" },
    { to: "/", label: "Genito Urinary Tumour" },
    { to: "/", label: "Intestinal Cancer" },
    { to: "/", label: "Leukemia (Blood Cancer)" },
    { to: "/", label: "Liver Cancer" },
    { to: "/", label: "Lung Cancer" },
    { to: "/", label: "Lung Carcinomas and Carcinoid Tumors" },
    { to: "/", label: "Lung Lymphoma" },
    { to: "/", label: "Lymphomas" },
    { to: "/", label: "Myeloma" },
    { to: "/", label: "Ovarian Cancer" },
    { to: "/", label: "Ovarian Tumor" },
    { to: "/", label: "Pancreatic Cancer" },
    { to: "/", label: "Prostate Cancer" },
    { to: "/", label: "Renal (Kidney) Cancer" },
    { to: "/", label: "Skin Cancer" },
    { to: "/", label: "Squamous Cell Carcinoma" },
    { to: "/", label: "Kidney Tumor" },
    { to: "/", label: "Tumors Of The Testes" },
    { to: "/", label: "Urinary Bladder Cancer" },
  ];

  return (
    <div className="flex gap-10 ">
      <div className="ml-28">
        <div className="flex items-center mb-3 gap-1">
          <img src={OncologistIcon} alt="Oncologist" className="w-12 h-12" />
          <h4 className="text-[18px] text-[#000066] font-semibold">
            Oncologist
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

export default Oncologist;
