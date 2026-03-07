import React from "react";
import { NavLink } from "react-router-dom";
import PhysiotherapistIcon from "../../../assets/dentist.png";
const Physiotherapist = () => {
const menuItems = [
  { to: "/", label: "Back Pain" },
  { to: "/", label: "Carpal Tunnel Syndrome" },
  { to: "/", label: "Chronic Pain Syndrome" },
  { to: "/", label: "Concussion" },
  { to: "/", label: "Dizziness, Vertigo, and Imbalance" },
  { to: "/", label: "Frozen Shoulder" },
  { to: "/", label: "Heel and Foot Pain" },
  { to: "/", label: "Low Back Pain" },
  { to: "/", label: "Motor Vehicle Accident Injuries" },
  { to: "/", label: "Neck Pain" },
  { to: "/", label: "Pelvic Floor Conditions" },
  { to: "/", label: "Post Surgery" },
  { to: "/", label: "Repetitive Strain" },
  { to: "/", label: "Rotator Cuff Injury" },
  { to: "/", label: "Running Injuries" },
  { to: "/", label: "Sciatica" },
  { to: "/", label: "Shoulder Pain" },
  { to: "/", label: "Sports Injuries" },
  { to: "/", label: "Sprains and Strains" },
  { to: "/", label: "Tennis Elbow" },
  { to: "/", label: "TMJ Dysfunction" },
  { to: "/", label: "Whiplash" },
  { to: "/", label: "Golfer’s Elbow" },
  { to: "/", label: "Headaches" },
  { to: "/", label: "Musculoskeletal Problems" },
  { to: "/", label: "Chronic Pain" },
  { to: "/", label: "Herniated Disc" },
  { to: "/", label: "Migraine Headaches" },
  { to: "/", label: "Fibromyalgia" },
  { to: "/", label: "Chronic Fatigue" },
  { to: "/", label: "Car Accident Injuries" },
  { to: "/", label: "Back Ache" },
  { to: "/", label: "Knee Pain" },
  { to: "/", label: "Lower Back Pain" },
  { to: "/", label: "TMJ" },
  { to: "/", label: "Tendonitis" },
  { to: "/", label: "Hiatal Hernia" },
  { to: "/", label: "Arthritis Management" },
  { to: "/", label: "Ligament Tear" },
  { to: "/", label: "Scoliosis" },
  { to: "/", label: "Post-Operative Pain" },
  { to: "/", label: "Arthritis" },
];

  return (
    <div className="ml-28">
      <div className="flex items-center mb-3 gap-1">
        <img src={PhysiotherapistIcon} alt="Physiotherapist" className="w-12 h-12" />
        <h4 className="text-[18px] text-[#000066] font-semibold">
        Physiotherapist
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

export default Physiotherapist;
