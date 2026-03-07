import React from "react";
import { NavLink } from "react-router-dom";
import Orthopedic_SurgeonIcon from "../../../assets/dentist.png";
const Orthopedic_Surgeon = () => {
  const menuItems = [
  { to: "/", label: "Back Ache" },
  { to: "/", label: "Bone Fracture" },
  { to: "/", label: "Bone Trauma" },
  { to: "/", label: "Fracture" },
  { to: "/", label: "Knee Pain" },
  { to: "/", label: "Ligament Tear" },
  { to: "/", label: "Lower Back Pain" },
  { to: "/", label: "Musculoskeletal Infection" },
  { to: "/", label: "Osteoporosis" },
  { to: "/", label: "Paget's Disease" },
  { to: "/", label: "Road Traffic Accident" },
  { to: "/", label: "Scoliosis" },
  { to: "/", label: "Sports Injury" },
  { to: "/", label: "Trauma Pain" },
  { to: "/", label: "Back Pain" },
  { to: "/", label: "Chronic Fatigue" },
  { to: "/", label: "Fibromyalgia" },
  { to: "/", label: "Musculoskeletal Problems" },
  { to: "/", label: "Sciatica" },
  { to: "/", label: "Car Accident Injuries" },
  { to: "/", label: "Chronic Pain" },
  { to: "/", label: "Herniated Disc" },
  { to: "/", label: "Neck Pain" },
  { to: "/", label: "Post-Operative Pain" },
  { to: "/", label: "Carpal Tunnel Syndrome" },
  { to: "/", label: "Frozen Shoulder" },
  { to: "/", label: "Golfer’s Elbow" },
  { to: "/", label: "Heel and Foot Pain" },
  { to: "/", label: "Low Back Pain" },
  { to: "/", label: "Motor Vehicle Accident Injuries" },
  { to: "/", label: "Post Surgery" },
  { to: "/", label: "Repetitive Strain" },
  { to: "/", label: "Rotator Cuff Injury" },
  { to: "/", label: "Running Injuries" },
  { to: "/", label: "Shoulder Pain" },
  { to: "/", label: "Sports Injuries" },
  { to: "/", label: "Sprains and Strains" },
  { to: "/", label: "Tendonitis" },
  { to: "/", label: "Tennis Elbow" },
  { to: "/", label: "TMJ Dysfunction" },
  { to: "/", label: "Thoracic Outlet Syndrome" },
];


  return (
    <div className="ml-28">
      <div className="flex items-center mb-3 gap-1">
        <img src={Orthopedic_SurgeonIcon} alt="Orthopedic_Surgeon" className="w-12 h-12" />
        <h4 className="text-[18px] text-[#000066] font-semibold">
          Orthopedic Surgeon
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

export default Orthopedic_Surgeon;
