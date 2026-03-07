import React from "react";
import { NavLink } from "react-router-dom";
import HepatologistIcon from "../../../assets/dentist.png";

const Hepatologist = () => {
  const menuItems = [
    // Hepatology / GI / Pancreatic
    { to: "/", label: "Adult Cystic Fibrosis" },
    { to: "/", label: "Bile Duct Cancer" },
    { to: "/", label: "Bile Duct Stones" },
    { to: "/", label: "Bile Duct Strictures" },
    { to: "/", label: "Biliary Atresia" },
    { to: "/", label: "Cholestasis" },
    { to: "/", label: "Chronic Hepatitis" },
    { to: "/", label: "Cirrhosis" },
    { to: "/", label: "Gall Bladder Cancer" },
    { to: "/", label: "Gall Bladder Stones" },
    { to: "/", label: "Hepatitis A" },
    { to: "/", label: "Hepatitis B" },
    { to: "/", label: "Hepatitis C" },
    { to: "/", label: "Hepatitis" },
    { to: "/", label: "Hepatobiliary Disease" },
    { to: "/", label: "Jaundice" },
    { to: "/", label: "Liver Diseases" },
    { to: "/", label: "Pancreas Diseases" },
    { to: "/", label: "Pancreatic Cancer" },
    { to: "/", label: "Pancreatic Cysts" },
    { to: "/", label: "Pancreatitis" },
    { to: "/", label: "Wilson's Disease" },
    { to: "/", label: "Portal Hypertension" },

    // Digestive Symptoms
    { to: "/", label: "Dyspepsia" },
    { to: "/", label: "Flatulence" },
    { to: "/", label: "Helicobacter Pylori Bacteria" },
    { to: "/", label: "Hernia" },
    { to: "/", label: "Nausea" },
    { to: "/", label: "Typhoid Fever" },
    { to: "/", label: "Indigestion" },
    { to: "/", label: "Heart Burn" },
    { to: "/", label: "Bloating" },
    { to: "/", label: "Gas" },
    { to: "/", label: "GERD (Gastroesophageal Reflux Disease)" },
    { to: "/", label: "Diarrhea" },
    { to: "/", label: "Constipation" },
    { to: "/", label: "Vomiting" },
    { to: "/", label: "Abdomen Pain" },

    // Pediatric
    { to: "/", label: "Allergy In Children" },
    { to: "/", label: "Asthma In Children" },
    { to: "/", label: "Down Syndrome" },
    { to: "/", label: "Growth Problem In Children" },
    { to: "/", label: "Hypothyroidism" },
    { to: "/", label: "Rubella" },
    { to: "/", label: "Teething Issue" },

    // Cardiology
    { to: "/", label: "Arrhythmias" },
    { to: "/", label: "Cardiovascular Diseases" },
    { to: "/", label: "Congenital Diseases" },
    { to: "/", label: "Heart Diseases" },
    { to: "/", label: "Hypertension" },
    { to: "/", label: "Ischemic Heart Disease" },

    // General / Infectious / Metabolic
    { to: "/", label: "Cold And Influenza" },
    { to: "/", label: "Acid Peptic Disease" },
    { to: "/", label: "Metabolic Disorder" },
    { to: "/", label: "Metabolic Syndrome" },
    { to: "/", label: "Abscess" },
    { to: "/", label: "Anemia" },
    { to: "/", label: "Arthritis" },
    { to: "/", label: "Chest Infections" },
    { to: "/", label: "Chicken Pox" },
    { to: "/", label: "Common Cold" },
    { to: "/", label: "Fatigue" },
    { to: "/", label: "Fever" },
    { to: "/", label: "Infectious Diseases" },
    { to: "/", label: "Muscle Aches" },
    { to: "/", label: "Sleep Disorders" },
  ];

  return (
    <div className="flex gap-10 ">
      <div className="ml-28">
        <div className="flex items-center mb-3 gap-1">
          <img
            src={HepatologistIcon}
            alt="Hepatologist"
            className="w-12 h-12"
          />
          <h4 className="text-[18px] text-[#000066] font-semibold">
            Hepatologist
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

export default Hepatologist;
