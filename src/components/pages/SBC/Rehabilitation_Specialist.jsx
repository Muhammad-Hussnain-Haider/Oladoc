import React from "react";
import { NavLink } from "react-router-dom";
import Rehabilitation_SpecialistIcon from "../../../assets/dentist.png";

const Rehabilitation_Specialist = () => {
  const menuItems = [
    { to: "/", label: "Chronic Fatigue" },
    { to: "/", label: "Fibromyalgia" },
    { to: "/", label: "Musculoskeletal Problems" },
    { to: "/", label: "Sciatica" },
    { to: "/", label: "TMJ" },
    { to: "/", label: "Headaches" },
    { to: "/", label: "Chronic Pain" },
    { to: "/", label: "Migraine Headaches" },
    { to: "/", label: "Carpal Tunnel Syndrome" },
    { to: "/", label: "Chronic Pain Syndrome" },
    { to: "/", label: "Dizziness, Vertigo, and Imbalance" },
    { to: "/", label: "Frozen Shoulder" },
    { to: "/", label: "Golfer’s Elbow" },
    { to: "/", label: "Heel and Foot Pain" },
    { to: "/", label: "Low Back Pain" },
    { to: "/", label: "Motor Vehicle Accident Injuries" },
    { to: "/", label: "Pelvic Floor Conditions" },
    { to: "/", label: "Post Surgery" },
    { to: "/", label: "Repetitive Strain" },
    { to: "/", label: "Rotator Cuff Injury" },
    { to: "/", label: "Running Injuries" },
    { to: "/", label: "Sports Injuries" },
    { to: "/", label: "Sprains and Strains" },
    { to: "/", label: "Tennis Elbow" },
    { to: "/", label: "TMJ Dysfunction" },
    { to: "/", label: "Whiplash" },
    { to: "/", label: "Car Accident Injuries" },
    { to: "/", label: "Herniated Disc" },
    { to: "/", label: "Facial Disfigurement" },
    { to: "/", label: "Benign Skin Tumors" },
    { to: "/", label: "Malignant Skin Tumors" },
    { to: "/", label: "Skin Fungal Infections" },
    { to: "/", label: "Obesity" },
    { to: "/", label: "Dyspepsia" },
    { to: "/", label: "Nausea" },
    { to: "/", label: "Typhoid Fever" },
    { to: "/", label: "Burns" },
    { to: "/", label: "Cyst" },
    { to: "/", label: "Endometriosis" },
    { to: "/", label: "Female Infertility" },
    { to: "/", label: "Fibroids" },
    { to: "/", label: "Gynaecological Tumors" },
    { to: "/", label: "Menstruation Problems" },
    { to: "/", label: "Ovarian Cyst" },
    { to: "/", label: "Post Menopausal Bleeding" },
    { to: "/", label: "PreEclampsia" },
    { to: "/", label: "Bile Duct Stones" },
    { to: "/", label: "Hepatitis A" },
    { to: "/", label: "Pulmonary Hypertension" },
    { to: "/", label: "Acute Kidney Injury" },
    { to: "/", label: "Chronic Kidney Disease" },
    { to: "/", label: "Glomerular Diseases" },
    { to: "/", label: "Kidney Disease" },
    { to: "/", label: "Pyelonephritis" },
    { to: "/", label: "Ligament Tear" },
    { to: "/", label: "Scoliosis" },
    { to: "/", label: "Allergy In Children" },
    { to: "/", label: "Asthma In Children" },
    { to: "/", label: "Chest Disease In Children" },
    { to: "/", label: "Down syndrome" },
    { to: "/", label: "Growth Problem In Children" },
    { to: "/", label: "Kidney Problems In Children" },
    { to: "/", label: "Measles" },
    { to: "/", label: "Mumps" },
    { to: "/", label: "Pneumonia In Children" },
    { to: "/", label: "Respiratory Disease In Children" },
    { to: "/", label: "Scarlet Fever" },
    { to: "/", label: "Concussion" },
    { to: "/", label: "Panic Disorder" },
    { to: "/", label: "Sleep Disorder" },
    { to: "/", label: "Concentration Problems" },
    { to: "/", label: "Early Parenting Issues" },
    { to: "/", label: "Family Problems" },
    { to: "/", label: "Mucus Plug" },
    { to: "/", label: "Sarcoidosis" },
    { to: "/", label: "Night Fall" },
    { to: "/", label: "Tendonitis" },
  ];

  return (
    <div className="flex gap-10 ">
      <div className="ml-28">
        <div className="flex items-center mb-3 gap-1">
          <img
            src={Rehabilitation_SpecialistIcon}
            alt="Rehabilitation_Specialist"
            className="w-12 h-12"
          />
          <h4 className="text-[18px] text-[#000066] font-semibold">
            Rehabilitation Specialist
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

export default Rehabilitation_Specialist;
