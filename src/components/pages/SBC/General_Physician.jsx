import React from "react";
import { NavLink } from "react-router-dom"; 
import General_PhysicianIcon from "../../../assets/dentist.png";
const  General_Physician= () => {
const menuItems = [
  { to: "/", label: "Bruise" },
  { to: "/", label: "Cold And Influenza" },
  { to: "/", label: "Common Cold" },
  { to: "/", label: "Constipation" },
  { to: "/", label: "Cough" },
  { to: "/", label: "Diarrhea" },
  { to: "/", label: "Fatigue" },
  { to: "/", label: "Fever" },
  { to: "/", label: "Flu" },
  { to: "/", label: "Muscle Aches" },
  { to: "/", label: "Nausea" },
  { to: "/", label: "Respiratory Diseases" },
  { to: "/", label: "Vomiting" },
  { to: "/", label: "Flatulence" },
  { to: "/", label: "Typhoid Fever" },
  { to: "/", label: "Bone Trauma" },
  { to: "/", label: "Osteoporosis" },
  { to: "/", label: "Trauma Pain" },
  { to: "/", label: "Dengue" },
  { to: "/", label: "Cancers Of The Endocrine Gland" },
  { to: "/", label: "Lack Of Growth" },
  { to: "/", label: "Hodgkin's Lymphoma" },
  { to: "/", label: "Leukemia" },
  { to: "/", label: "Lymphoma" },
  { to: "/", label: "Platelets Disorder" },
  { to: "/", label: "Thalassemia" },
  { to: "/", label: "Toxoplasmosis" },
  { to: "/", label: "TTP" },
  { to: "/", label: "Dyspepsia" },
  { to: "/", label: "Enteric Fever" },
  { to: "/", label: "Helicobacter Pylori Bacteria" },
  { to: "/", label: "Whooping Cough" },
  { to: "/", label: "Diarrhea" },
  { to: "/", label: "Heart Burn" },
  { to: "/", label: "Bloating" },
  { to: "/", label: "Gas" },
  { to: "/", label: "GERD (Gastroesophageal Reflux Disease)" },
  { to: "/", label: "Pneumonia" },
  { to: "/", label: "Back Ache" },
  { to: "/", label: "Blood Pressure" },
  { to: "/", label: "Obesity" },
  { to: "/", label: "Abdominal Pain" },
  { to: "/", label: "Coughing" },
  { to: "/", label: "Allergic Rhinitis" },
  { to: "/", label: "Allergies" },
  { to: "/", label: "Headache" },
  { to: "/", label: "Dizziness" },
  { to: "/", label: "Back Pain" },
  { to: "/", label: "Urinary Tract Infections" },
  { to: "/", label: "Orthostatic Hypotension" },
];

  return (
    <div className="ml-28">
      <div className="flex items-center mb-3 gap-1">
         <img src={General_PhysicianIcon} alt="General_Physician"  className="w-12 h-12"/> 
        <h4 className="text-[18px] text-[#000066] font-semibold">
          General Physician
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

export default General_Physician;
