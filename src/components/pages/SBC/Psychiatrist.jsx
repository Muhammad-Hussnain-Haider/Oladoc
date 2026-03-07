import React from "react";
import { NavLink } from "react-router-dom";
import PsychiatristIcon from "../../../assets/dentist.png";


const Psychiatrist = () => {
  const menuItems = [
  { to: "/", label: "Anxiety Disorder" },
  { to: "/", label: "Aphasia" },
  { to: "/", label: "Attention Deficit Hyperactivity Disorder (ADHD)" },
  { to: "/", label: "Bipolar Disorder" },
  { to: "/", label: "Depression" },
  { to: "/", label: "Learning Difficulty" },
  { to: "/", label: "Obsessive Compulsive Disorder" },
  { to: "/", label: "Panic Disorder" },
  { to: "/", label: "Phobias" },
  { to: "/", label: "Post Traumatic Stress Disorder (PTSD)" },
  { to: "/", label: "Schizophrenia" },
  { to: "/", label: "Sleep Disorder" },
  { to: "/", label: "Social Phobia" },
  { to: "/", label: "Insomnia" },
  { to: "/", label: "Anxiety" },
  { to: "/", label: "Male Sexual Dysfunction" },
  { to: "/", label: "Eating Disorders" },
];

  return (
    <div className="flex gap-10 ">
      <div className="ml-28">
        <div className="flex items-center mb-3 gap-1">
          <img src={PsychiatristIcon} alt="Psychiatrist" className="w-12 h-12" />
          <h4 className="text-[18px] text-[#000066] font-semibold">Psychiatrist</h4>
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

export default Psychiatrist;
