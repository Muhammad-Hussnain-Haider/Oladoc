import React from "react";
import { NavLink } from "react-router-dom";
import PainManagementSpecialistIcon from "../../../assets/dentist.png";

const PainManagementSpecialist = () => {
  const menuItems = [
    { to: "/", label: "Chronic Pain" },
    { to: "/", label: "Post-Operative Pain" },
    { to: "/", label: "Back Ache" },
    { to: "/", label: "Knee Pain" },
    { to: "/", label: "Ligament Tear" },
    { to: "/", label: "Lower Back Pain" },
    { to: "/", label: "Scoliosis" },
    { to: "/", label: "Chronic Fatigue" },
    { to: "/", label: "Fibromyalgia" },
    { to: "/", label: "Headaches" },
    { to: "/", label: "Musculoskeletal Problems" },
    { to: "/", label: "Sciatica" },
    { to: "/", label: "Car Accident Injuries" },
    { to: "/", label: "Herniated Disc" },
    { to: "/", label: "Migraine Headaches" },
  ];

  return (
    <div className="flex gap-10 ">
      <div className="ml-28">
        <div className="flex items-center mb-3 gap-1">
          <img
            src={PainManagementSpecialistIcon}
            alt="PainManagementSpecialist"
            className="w-12 h-12"
          />
          <h4 className="text-[18px] text-[#000066] font-semibold">
            Pain Management Specialist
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

export default PainManagementSpecialist;
