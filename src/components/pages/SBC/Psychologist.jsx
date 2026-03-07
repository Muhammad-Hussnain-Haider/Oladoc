import React from "react";
import { NavLink } from "react-router-dom";
import PsychologistIcon from "../../../assets/dentist.png";
const Psychologist = () => {
  const menuItems = [
    { to: "/", label: "Anxiety Disorder" },
    { to: "/", label: "Concentration Problems" },
    { to: "/", label: "Depression" },
    { to: "/", label: "Early Parenting Issues" },
    { to: "/", label: "Emotional Outbursts" },
    { to: "/", label: "Family Problems" },
    { to: "/", label: "Marital Conflict" },
    { to: "/", label: "Panic Disorder" },
    { to: "/", label: "Phobias" },
    { to: "/", label: "Sleep Disorder" },
    { to: "/", label: "Social Phobia" },
    { to: "/", label: "Stammering" },
    { to: "/", label: "Sciatica" },
    { to: "/", label: "Chronic Pain Syndrome" },
    { to: "/", label: "Concussion" },
    { to: "/", label: "Dizziness, Vertigo, and Imbalance" },
    { to: "/", label: "Frozen Shoulder" },
    { to: "/", label: "Heel and Foot Pain" },
    { to: "/", label: "Low Back Pain" },
    { to: "/", label: "Motor Vehicle Accident Injuries" },
    { to: "/", label: "Post Surgery" },
    { to: "/", label: "Rotator Cuff Injury" },
    { to: "/", label: "Running Injuries" },
    { to: "/", label: "Sports Injuries" },
    { to: "/", label: "Pain" },
    { to: "/", label: "Anxiety" },
    { to: "/", label: "Eating Disorders" },
  ];
  return (
    <div className="ml-28">
      <div className="flex items-center mb-3 gap-1">
        <img src={PsychologistIcon} alt="Psychologist" className="w-12 h-12" />
        <h4 className="text-[18px] text-[#000066] font-semibold">
          Psychologist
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

export default Psychologist;
