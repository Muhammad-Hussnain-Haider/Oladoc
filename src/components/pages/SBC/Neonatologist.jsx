import React from "react";
import { NavLink } from "react-router-dom";
import NeonatologistIcon from "../../../assets/dentist.png";

const Neonatologist = () => {
  const menuItems = [
    { to: "/", label: "Abdomen Diseases In Children" },
    { to: "/", label: "Allergy In Children" },
    { to: "/", label: "Asthma In Children" },
    { to: "/", label: "Cerebral Palsy (CP)" },
    { to: "/", label: "Chest Disease In Children" },
    { to: "/", label: "Chest Infection In Children" },
    { to: "/", label: "Childhood Cancer" },
    { to: "/", label: "Down Syndrome" },
    { to: "/", label: "Eating Problems In Children" },
    { to: "/", label: "Fever In Children" },
    { to: "/", label: "Growth Problem In Children" },
    { to: "/", label: "Hypothyroidism" },
    { to: "/", label: "Kawasaki Disease" },
    { to: "/", label: "Kidney Problems In Children" },
    { to: "/", label: "Measles" },
    { to: "/", label: "Mumps" },
    { to: "/", label: "Pneumonia In Children" },
    { to: "/", label: "Respiratory Disease In Children" },
    { to: "/", label: "Respiratory Tract Infection (RTI)" },
    { to: "/", label: "Rubella" },
    { to: "/", label: "Scarlet Fever" },
    { to: "/", label: "Sturge Weber Syndrome" },
    { to: "/", label: "Teething Issue" },
    { to: "/", label: "Whooping Cough" },
    { to: "/", label: "Bile Duct Stones" },
    { to: "/", label: "Cirrhosis" },
    { to: "/", label: "Hepatobiliary Disease" },
    { to: "/", label: "Cleft Lip And Palate" },
    { to: "/", label: "Birth Defects" },
    { to: "/", label: "Kernicterus" },
    { to: "/", label: "Meconium Aspiration Syndrome" },
    { to: "/", label: "Neonatal Jaundice" },
    { to: "/", label: "Neonatal Sepsis" },
    { to: "/", label: "Respiratory Distress Syndrome" },
    { to: "/", label: "Platelets Disorder" },
    { to: "/", label: "Thalassemia" },
    { to: "/", label: "Hepatitis A" },
    { to: "/", label: "Hodgkin's Lymphoma" },
    { to: "/", label: "Leukemia" },
    { to: "/", label: "Lymphoma" },
    { to: "/", label: "Cholestasis" },
    { to: "/", label: "Albinism" },
    { to: "/", label: "Diarrhea" },
  ];

  return (
    <div className="flex gap-10 ">
      <div className="ml-28">
        <div className="flex items-center mb-3 gap-1">
          <img
            src={NeonatologistIcon}
            alt="Neonatologist"
            className="w-12 h-12"
          />
          <h4 className="text-[18px] text-[#000066] font-semibold">
            Neonatologist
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

export default Neonatologist;
