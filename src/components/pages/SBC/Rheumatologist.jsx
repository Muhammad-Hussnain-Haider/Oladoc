import React from "react";
import { NavLink } from "react-router-dom";
import RheumatologistIcon from "../../../assets/dentist.png";

const Rheumatologist = () => {
  const menuItems = [
    { to: "/", label: "Ankylosing Spondylitis" },
    { to: "/", label: "Behcet's Disease" },
    { to: "/", label: "Bursitis / Tendinitis" },
    { to: "/", label: "Churg-Strauss Dyndrome" },
    { to: "/", label: "Corticosteroid-Induced Osteoporosis" },
    { to: "/", label: "Fibromyalgia" },
    { to: "/", label: "Giant Cell Arteritis" },
    { to: "/", label: "Gout" },
    { to: "/", label: "Henoch-Schonlein Purpura" },
    { to: "/", label: "Hypersensitivity Vasculitis" },
    { to: "/", label: "Juvenile Rheumatoid Arthritis" },
    { to: "/", label: "Kawasaki Syndrome" },
    { to: "/", label: "Lupus" },
    { to: "/", label: "Lupus Nephritis" },
    { to: "/", label: "Lyme Disease" },
    { to: "/", label: "Mixed Connective Tissue Disease" },
    { to: "/", label: "Myositis" },
    { to: "/", label: "Osteoarthritis" },
    { to: "/", label: "Polyarteritis Nodosa" },
    { to: "/", label: "Polymyalgia Rheumatica" },
    { to: "/", label: "Polymyositis / Dermatomyositis" },
    { to: "/", label: "Primary Antiphospholipid Syndrome" },
    { to: "/", label: "Psoriatic Arthritis" },
    { to: "/", label: "Raynaud's Phenomenon" },
    { to: "/", label: "Reactive Arthritis" },
    { to: "/", label: "Rheumatoid Arthritis" },
    { to: "/", label: "Scleroderma" },
    { to: "/", label: "Sjögren's Syndrome" },
    { to: "/", label: "Takayasu's Arteritis" },
    { to: "/", label: "Undifferentiated Spondyloarthropathy" },
    { to: "/", label: "Vasculitis" },
    { to: "/", label: "Wegener's Granulomatosis" },
    { to: "/", label: "Helicobacter Pylori Bacteria" },
    { to: "/", label: "Typhoid Fever" },
    { to: "/", label: "Respiratory Diseases" },
    { to: "/", label: "Interstitial Lung Disease (ILD)" },
    { to: "/", label: "Dyspepsia" },
    { to: "/", label: "Flatulence" },
    { to: "/", label: "Nausea" },
    { to: "/", label: "Arthritis" },
    { to: "/", label: "Osteoporosis" },
    { to: "/", label: "Arthritis Management" },
    { to: "/", label: "Dermatomyositis" },
    { to: "/", label: "Muscle Aches" },
  ];

  return (
    <div className="flex gap-10 ">
      <div className="ml-28">
        <div className="flex items-center mb-3 gap-1">
          <img
            src={RheumatologistIcon}
            alt="Rheumatologist"
            className="w-12 h-12"
          />
          <h4 className="text-[18px] text-[#000066] font-semibold">
            Rheumatologist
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

export default Rheumatologist;
