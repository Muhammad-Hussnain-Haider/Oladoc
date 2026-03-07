import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import dropdownIcon from "../../assets/dropdown_icon.svg";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  const menuItems = [
    { to: "/doctors", icon: dropdownIcon, label: "Doctors" },
    { to: "/hospitals", icon: dropdownIcon, label: "Hospitals" },
    { to: "/labsanddiagnostics", icon: dropdownIcon, label: "Labs and Diagnostics" },
    { to: "/surgeries", label: "Surgeries" },
    { to: "/healthblogs", label: "Health Blogs" },
  ];

  return (
    <nav className="relative">
      <button
        className="md:hidden flex items-center justify-center p-2"
        onClick={() => setOpen(!open)}
        aria-label="Toggle menu"
      >
        <div className="space-y-1.5">
          <span className="block h-0.5 w-6 bg-black"></span>
          <span className="block h-0.5 w-6 bg-black"></span>
          <span className="block h-0.5 w-6 bg-black"></span>
        </div>
      </button>

      <ul
        className={`
          flex flex-col md:flex-row md:gap-6 gap-3 items-start md:items-center font-semibold text-[#232426]
          ${open ? "flex absolute top-full left-0 w-full bg-white p-4 shadow-md md:shadow-none md:bg-transparent md:static" : "hidden md:flex"}
        `}
      >
        {menuItems.map((item, index) => (
          <li key={index} className="w-full md:w-auto">
            <NavLink
              to={item.to}
              className="flex items-center gap-2 text-sm sm:text-[14.5px]"
              onClick={() => setOpen(false)}
            >
              {item.label}
              {item.icon && <img src={item.icon} alt="icon" className="w-3 mt-1" />}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default Navbar;
