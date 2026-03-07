import React from "react";
import { NavLink } from "react-router-dom"; 
import  PediatricianIcon from "../../../assets/dentist.png";
const  Pediatrician= () => {
const menuItems = [
  { to: "/", label: "Abdomen Diseases In Children" },
  { to: "/", label: "Albinism" },
  { to: "/", label: "Allergy In Children" },
  { to: "/", label: "Asthma In Children" },
  { to: "/", label: "Birth Defects" },
  { to: "/", label: "Cerebral Palsy (CP)" },
  { to: "/", label: "Chest Disease In Children" },
  { to: "/", label: "Chest Infection In Children" },
  { to: "/", label: "Chicken Pox" },
  { to: "/", label: "Childhood Cancer" },
  { to: "/", label: "Childhood Joints Deformity" },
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
  { to: "/", label: "Cholestasis" },
  { to: "/", label: "Cirrhosis" },
  { to: "/", label: "Hepatitis A" },
  { to: "/", label: "Hepatobiliary Disease" },
  { to: "/", label: "Cleft Lip And Palate" },
  { to: "/", label: "Leukemia" },
  { to: "/", label: "Platelets Disorder" },
  { to: "/", label: "Thalassemia" },
  { to: "/", label: "Hodgkin's Lymphoma" },
  { to: "/", label: "Lymphoma" },
  { to: "/", label: "Dyspepsia" },
  { to: "/", label: "Flatulence" },
  { to: "/", label: "Nausea" },
  { to: "/", label: "Typhoid Fever" },
  { to: "/", label: "Cough" },
  { to: "/", label: "Flu" },
  { to: "/", label: "Respiratory Diseases" },
  { to: "/", label: "Vomiting" },
  { to: "/", label: "Diarrhea" },
  { to: "/", label: "Congenital Diseases" },
  { to: "/", label: "Abdominal Pain" },
  { to: "/", label: "Abscess" },
];


  return (
    <div className="ml-28">
      <div className="flex items-center mb-3 gap-1">
         <img src={PediatricianIcon} alt="Pediatrician"  className="w-12 h-12"/> 
        <h4 className="text-[18px] text-[#000066] font-semibold">
          Pediatrician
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

export default Pediatrician;
