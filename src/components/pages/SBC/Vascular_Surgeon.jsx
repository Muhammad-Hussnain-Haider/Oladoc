import React from "react";
import { NavLink } from "react-router-dom";
import Vascular_SurgeonIcon from "../../../assets/dentist.png";

const Vascular_Surgeon = () => {
  const menuItems = [
    { to: "/", label: "Abdominal Aortic Aneurysm (AAA)" },
    { to: "/", label: "Aortic Arch Conditions" },
    { to: "/", label: "Aortoiliac Occlusive Disease" },
    { to: "/", label: "Arm Artery Disease" },
    { to: "/", label: "Carotid Artery Disease" },
    { to: "/", label: "Chronic Pelvic Pain" },
    { to: "/", label: "Chronic Ulcers of the Leg/Foot" },
    { to: "/", label: "Chronic Venous Insufficiency" },
    { to: "/", label: "Chronic Venous Thrombosis" },
    { to: "/", label: "Deep Vein Thrombosis (DVT)" },
    { to: "/", label: "Diabetic Vascular Disease" },
    { to: "/", label: "Digital Artery Conditions" },
    { to: "/", label: "Leg Artery Disease" },
    { to: "/", label: "Liver Disease" },
    { to: "/", label: "Lymphedema" },
    { to: "/", label: "Pelvic Venous Incompetence" },
    { to: "/", label: "Peripheral Artery Disease (PAD)" },
    { to: "/", label: "Thoracic Outlet Syndrome" },
    { to: "/", label: "Varicose and Spider Veins" },
    { to: "/", label: "Vascular Malformations" },
    { to: "/", label: "Venous Ulcerations" },
    { to: "/", label: "Visceral Artery Conditions" },
    { to: "/", label: "Varicose Veins" },
  ];

  return (
    <div className="flex gap-10 ">
      <div className="ml-28">
        <div className="flex items-center mb-3 gap-1">
          <img
            src={Vascular_SurgeonIcon}
            alt="Vascular_Surgeon"
            className="w-12 h-12"
          />
          <h4 className="text-[18px] text-[#000066] font-semibold">
            Vascular Surgeon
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

export default Vascular_Surgeon;
