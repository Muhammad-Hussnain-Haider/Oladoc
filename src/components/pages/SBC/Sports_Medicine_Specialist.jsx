import React from "react";
import { NavLink } from "react-router-dom";
import Sports_Medicine_SpecialistIcon from "../../../assets/dentist.png";

const Sports_Medicine_Specialist = () => {
  const menuItems = [
    { to: "/", label: "Sciatica" },
    { to: "/", label: "Car Accident Injuries" },
    { to: "/", label: "Chronic Pain" },
    { to: "/", label: "Herniated Disc" },
    { to: "/", label: "Sports Injury" },
    { to: "/", label: "Carpal Tunnel Syndrome" },
    { to: "/", label: "Golfer’s Elbow" },
    { to: "/", label: "Heel and Foot Pain" },
    { to: "/", label: "Low Back Pain" },
    { to: "/", label: "Sprains and Strains" },
    { to: "/", label: "TMJ Dysfunction" },
    { to: "/", label: "Chronic Pain Syndrome" },
    { to: "/", label: "Concussion" },
    { to: "/", label: "Dizziness, Vertigo, and Imbalance" },
    { to: "/", label: "Frozen Shoulder" },
    { to: "/", label: "Motor Vehicle Accident Injuries" },
    { to: "/", label: "Pelvic Floor Conditions" },
    { to: "/", label: "Post Surgery" },
    { to: "/", label: "Repetitive Strain" },
    { to: "/", label: "Rotator Cuff Injury" },
    { to: "/", label: "Running Injuries" },
    { to: "/", label: "Sports Injuries" },
    { to: "/", label: "Tennis Elbow" },
    { to: "/", label: "Whiplash" },
    { to: "/", label: "Tendonitis" },
  ];

  return (
    <div className="flex gap-10 ">
      <div className="ml-28">
        <div className="flex items-center mb-3 gap-1">
          <img
            src={Sports_Medicine_SpecialistIcon}
            alt="Sports_Medicine_Specialist"
            className="w-12 h-12"
          />
          <h4 className="text-[18px] text-[#000066] font-semibold">
            Sports Medicine Specialist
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

export default Sports_Medicine_Specialist;
