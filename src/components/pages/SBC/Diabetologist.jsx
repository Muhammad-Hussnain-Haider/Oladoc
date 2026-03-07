import React from "react";
import { NavLink } from "react-router-dom";
import DiabetologistIcon from "../../../assets/dentist.png";
const Diabetologist = () => {
  const menuItems = [
    { to: "/", label: "Myocardial Infarction (MI)" },
    { to: "/", label: "Palpitations" },
    { to: "/", label: "Pulmonary Edema" },
    { to: "/", label: "Tachycardia" },
    { to: "/", label: "Diabetes Mellitus" },
    { to: "/", label: "Cancers Of The Endocrine Gland" },
    { to: "/", label: "Lack Of Growth" },
    { to: "/", label: "Metabolic Disorder" },
    { to: "/", label: "Dyspepsia" },
    { to: "/", label: "Typhoid Fever" },
    { to: "/", label: "Osteoporosis" },
    { to: "/", label: "Diarrhea" },
    { to: "/", label: "Gas" },
    { to: "/", label: "Cough" },
    { to: "/", label: "Angina" },
    { to: "/", label: "High Blood Pressure" },
    { to: "/", label: "Arrhythmias" },
    { to: "/", label: "Rheumatic Heart Disease" },
    { to: "/", label: "Metabolic Syndrome" },
    { to: "/", label: "Asthma" },
    { to: "/", label: "Constipation" },
    { to: "/", label: "Fibromyalgia" },
    { to: "/", label: "Sinusitis" },
    { to: "/", label: "Urinary Stones" },
    { to: "/", label: "Atrial Fibrillation" },
    { to: "/", label: "Cardiovascular Diseases" },
    { to: "/", label: "Heart Diseases" },
    { to: "/", label: "Heart Failure" },
    { to: "/", label: "Hypertension" },
    { to: "/", label: "Ischemic Heart Disease" },
    { to: "/", label: "Obesity" },
    { to: "/", label: "Addison's Disease" },
    { to: "/", label: "Cholesterol Disorders" },
    { to: "/", label: "Cushing's Syndrome" },
    { to: "/", label: "Goiter" },
    { to: "/", label: "Hyperthyroidism" },
    { to: "/", label: "Hypoglycemia" },
    { to: "/", label: "Hypothyroidism" },
    { to: "/", label: "Over Or Under Production Of Hormones" },
    { to: "/", label: "Thyroid Disease" },
    { to: "/", label: "Allergic Rhinitis" },
    { to: "/", label: "Cold And Influenza" },
    { to: "/", label: "Tonsillitis" },
    { to: "/", label: "Acid Peptic Disease" },
    { to: "/", label: "Black Stools" },
    { to: "/", label: "Bloating" },
    { to: "/", label: "Chronic Hepatitis" },
    { to: "/", label: "Enteric Fever" },
    { to: "/", label: "Flatulence" },
    { to: "/", label: "Gastric Ulcer" },
    { to: "/", label: "Gastroenteritis" },
    { to: "/", label: "Helicobacter Pylori Bacteria" },
    { to: "/", label: "Hepatitis B" },
    { to: "/", label: "Hepatitis C" },
    { to: "/", label: "Jaundice" },
    { to: "/", label: "Liver Diseases" },
    { to: "/", label: "Nausea" },
    { to: "/", label: "Pancreas Disease" },
    { to: "/", label: "Abdomen Pain" },
    { to: "/", label: "Abscess" },
    { to: "/", label: "Anemia" },
    { to: "/", label: "Arthritis" },
    { to: "/", label: "Back Ache" },
    { to: "/", label: "Blood Pressure" },
    { to: "/", label: "Bruise" },
    { to: "/", label: "Chest Infections" },
    { to: "/", label: "Chicken Pox" },
    { to: "/", label: "Common Cold" },
    { to: "/", label: "Fatigue" },
    { to: "/", label: "Fever" },
    { to: "/", label: "Flu" },
    { to: "/", label: "Infectious Diseases" },
    { to: "/", label: "Muscle Aches" },
    { to: "/", label: "Respiratory Diseases" },
    { to: "/", label: "Sleep Disorders" },
    { to: "/", label: "Urine Problems" },
    { to: "/", label: "Vomiting" },
    { to: "/", label: "Hemophilias" },
    { to: "/", label: "Idiopathic Thrombocytopenic Purpura (ITP)" },
    { to: "/", label: "Bronchiectasis" },
    { to: "/", label: "Bronchitis" },
    { to: "/", label: "Chest Diseases" },
    { to: "/", label: "COPD" },
    { to: "/", label: "Dengue" },
    { to: "/", label: "Electrolyte Imbalances" },
    { to: "/", label: "Endocrine Disorders" },
    { to: "/", label: "Hepatitis" },
    { to: "/", label: "Purpura" },
    { to: "/", label: "Restless Leg Syndrome" },
    { to: "/", label: "TB Chest" },
    { to: "/", label: "Tetanus" },
    { to: "/", label: "Tuberculosis" },
    { to: "/", label: "Knee Pain" },
    { to: "/", label: "Lower Back Pain" },
    { to: "/", label: "Musculoskeletal Infection" },
    { to: "/", label: "Bronchial Asthma" },
    { to: "/", label: "Chronic Bronchitis" },
    { to: "/", label: "Chronic Obstructive Pulmonary Disease (COPD)" },
    { to: "/", label: "Emphysema" },
    { to: "/", label: "Hypoxia" },
    { to: "/", label: "Interstitial Lung Disease (ILD)" },
    { to: "/", label: "Sarcoidosis" },
    { to: "/", label: "Gout" },
    { to: "/", label: "Henoch-Schonlein Purpura" },
    { to: "/", label: "Lupus" },
    { to: "/", label: "Mixed Connective Tissue Disease" },
    { to: "/", label: "Osteoarthritis" },
    { to: "/", label: "Polymyositis / Dermatomyositis" },
    { to: "/", label: "Primary Antiphospholipid Syndrome" },
    { to: "/", label: "Raynaud's Phenomenon" },
    { to: "/", label: "Rheumatoid Arthritis" },
    { to: "/", label: "Scleroderma" },
    { to: "/", label: "Vasculitis" },
    { to: "/", label: "Kidney Stone" },
  ];

  return (
    <div className="ml-28">
      <div className="flex items-center mb-3 gap-1">
        <img
          src={DiabetologistIcon}
          alt="Diabetologist"
          className="w-12 h-12"
        />
        <h4 className="text-[18px] text-[#000066] font-semibold">
          Diabetologist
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

export default Diabetologist;
