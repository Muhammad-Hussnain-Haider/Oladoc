import React from "react";
import { NavLink } from "react-router-dom"; 
import Internal_Medicine_SpecialistIcon from "../../../assets/dentist.png";
const  Internal_Medicine_Specialist= () => {
const menuItems = [
  { to: "/", label: "Hypertension" },
  { to: "/", label: "Common Cold" },
  { to: "/", label: "Cough" },
  { to: "/", label: "Fever" },
  { to: "/", label: "Infectious Diseases" },
  { to: "/", label: "Dyspepsia" },
  { to: "/", label: "Enteric Fever" },
  { to: "/", label: "Helicobacter Pylori Bacteria" },
  { to: "/", label: "Typhoid Fever" },
  { to: "/", label: "Respiratory Diseases" },
  { to: "/", label: "Atherosclerosis" },
  { to: "/", label: "Atrial Fibrillation" },
  { to: "/", label: "Cardiology Diseases" },
  { to: "/", label: "Heart Failure" },
  { to: "/", label: "Myocardial Infarction (MI)" },
  { to: "/", label: "Palpitations" },
  { to: "/", label: "Pulmonary Edema" },
  { to: "/", label: "Tachycardia" },
  { to: "/", label: "Lack Of Growth" },
  { to: "/", label: "Metabolic Disorder" },
  { to: "/", label: "Cancers Of The Endocrine Gland" },
  { to: "/", label: "Pulmonary Hypertension" },
  { to: "/", label: "Tuberculosis" },
  { to: "/", label: "Atelectasis" },
  { to: "/", label: "Chronic Obstructive Pulmonary Disease (COPD)" },
  { to: "/", label: "Embolism" },
  { to: "/", label: "Emphysema" },
  { to: "/", label: "Interstitial Lung Disease (ILD)" },
  { to: "/", label: "Sarcoidosis" },
  { to: "/", label: "Flatulence" },
  { to: "/", label: "Hernia" },
  { to: "/", label: "Nausea" },
  { to: "/", label: "Urinary Stones" },
  { to: "/", label: "Bronchitis" },
  { to: "/", label: "Chest Diseases" },
  { to: "/", label: "Chest Infection" },
  { to: "/", label: "Coughing" },
  { to: "/", label: "Duchenne Muscular Dystrophy" },
  { to: "/", label: "Electrolyte Imbalances" },
  { to: "/", label: "Endocrine Disorders" },
  { to: "/", label: "HIV" },
  { to: "/", label: "Lung Cancer" },
  { to: "/", label: "Metabolic Acidosis" },
  { to: "/", label: "Progressive Multifocal Leukoencephalopathy (PML)" },
  { to: "/", label: "Purpura" },
  { to: "/", label: "Restless Leg Syndrome" },
  { to: "/", label: "Sjogren's Syndrome" },
  { to: "/", label: "TB Chest" },
  { to: "/", label: "Tetanus" },
  { to: "/", label: "Flu" },
  { to: "/", label: "Constipation" },
  { to: "/", label: "Obesity" },
  { to: "/", label: "Hepatitis A" },
  { to: "/", label: "Hypothyroidism" },
  { to: "/", label: "Mucus Plug" },
  { to: "/", label: "Vomiting" },
  { to: "/", label: "Male Infertility" },
  { to: "/", label: "Female Infertility" },
  { to: "/", label: "Osteoporosis" },
  { to: "/", label: "Fibromyalgia" },
  { to: "/", label: "Bursitis / Tendinitis" },
  { to: "/", label: "Giant Cell Arteritis" },
  { to: "/", label: "Gout" },
  { to: "/", label: "Hypersensitivity Vasculitis" },
  { to: "/", label: "Mixed Connective Tissue Disease" },
  { to: "/", label: "Myositis" },
  { to: "/", label: "Osteoarthritis" },
  { to: "/", label: "Polymyalgia Rheumatica" },
  { to: "/", label: "Polymyositis / Dermatomyositis" },
  { to: "/", label: "Psoriatic Arthritis" },
  { to: "/", label: "Raynaud's Phenomenon" },
  { to: "/", label: "Reactive Arthritis" },
  { to: "/", label: "Rheumatoid Arthritis" },
  { to: "/", label: "Scleroderma" },
  { to: "/", label: "Whooping Cough" },
  { to: "/", label: "Asthma" },
  { to: "/", label: "Cardiac Arrest" },
  { to: "/", label: "Bloating" },
  { to: "/", label: "Behcet's Disease" },
  { to: "/", label: "Churg-Strauss Syndrome" },
  { to: "/", label: "Henoch-Schonlein Purpura" },
  { to: "/", label: "Juvenile Rheumatoid Arthritis" },
  { to: "/", label: "Kawasaki Syndrome" },
  { to: "/", label: "Lupus" },
  { to: "/", label: "Polyarteritis Nodosa" },
  { to: "/", label: "Primary Antiphospholipid Syndrome" },
  { to: "/", label: "Takayasu's Arteritis" },
  { to: "/", label: "Vasculitis" },
  { to: "/", label: "Wegener's Granulomatosis" },
  { to: "/", label: "Abdominal Pain" },
  { to: "/", label: "Indigestion" },
  { to: "/", label: "Sinusitis" },
  { to: "/", label: "Angina" },
  { to: "/", label: "Arrhythmias" },
  { to: "/", label: "Cardiovascular Diseases" },
  { to: "/", label: "Congenital Diseases" },
  { to: "/", label: "Heart Burn" },
  { to: "/", label: "Heart Diseases" },
  { to: "/", label: "Ischemic Heart Disease" },
  { to: "/", label: "Cushing's Syndrome" },
  { to: "/", label: "Goiter" },
  { to: "/", label: "Hyperthyroidism" },
  { to: "/", label: "Hypoglycemia" },
  { to: "/", label: "Infertility" },
  { to: "/", label: "Thyroid Disease" },
  { to: "/", label: "Turner Syndrome" },
  { to: "/", label: "Tonsillitis" },
  { to: "/", label: "Acid Peptic Disease" },
  { to: "/", label: "Black Stools" },
  { to: "/", label: "Chronic Hepatitis" },
  { to: "/", label: "Gas" },
  { to: "/", label: "Gastric Ulcer" },
  { to: "/", label: "Gastroenteritis" },
  { to: "/", label: "GERD (Gastroesophageal Reflux Disease)" },
  { to: "/", label: "Hemorrhoids" },
  { to: "/", label: "Hepatitis B" },
  { to: "/", label: "Hepatitis C" },
  { to: "/", label: "Jaundice" },
  { to: "/", label: "Liver Diseases" },
  { to: "/", label: "Pancreatitis" },
  { to: "/", label: "Wilson's Disease" },
  { to: "/", label: "Fracture" },
  { to: "/", label: "Knee Pain" },
  { to: "/", label: "Lower Back Pain" },
  { to: "/", label: "Muscle Aches" },
  { to: "/", label: "Sleep Disorders" },
  { to: "/", label: "Hemophilia" },
  { to: "/", label: "Idiopathic Thrombocytopenic Purpura (ITP)" },
  { to: "/", label: "Cirrhosis" },
  { to: "/", label: "Down Syndrome" },
  { to: "/", label: "Hypoxia" },
];

  return (
    <div className="ml-28">
      <div className="flex items-center mb-3 gap-1">
         <img src={Internal_Medicine_SpecialistIcon} alt="Internal_Medicine_Specialist"  className="w-12 h-12"/> 
        <h4 className="text-[18px] text-[#000066] font-semibold">
          Internal Medicine Specialist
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

export default Internal_Medicine_Specialist;
