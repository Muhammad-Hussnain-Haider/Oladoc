import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import dashboard from "../../../../assets/dashboard.png";
import calender from "../../../../assets/calendar.png";
import payment from "../../../../assets/payment.png";
import employee from "../../../../assets/employee.png";

const PatientSidebar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const menuitems = [
    { image: dashboard, name: "Dashboard", path: "/patient/patientdashboard" },
    {
      image: calender,
      name: "Appointments",
      path: "/patient/patientappointments",
    },
    { image: payment, name: "Payments", path: "/payments" },
    { image: employee, name: "Lab Reports", path: "/patient/labreports" },
  ];

  const linkClass = ({ isActive }) => `
  flex items-center px-6 py-3 space-x-4  cursor-pointer
  border-l-6
  ${
    isActive
      ? "border-white  text-[#667eea] font-semibold"
      : "border-transparent text-white"
  }
    hover:border-white transition-colors duration-200
`;

  return (
    <>
      <div className="flex items-center p-4 md:hidden bg-white">
        <button onClick={() => setIsOpen(!isOpen)} className="mr-3">
          <i className="fa-solid fa-bars text-[#000066] text-2xl"></i>
        </button>
        <img src="/FooterImg.png" alt="Logo" className="w-24 h-10" />
      </div>

      <div
        className={`
          fixed md:static top-0 left-0 h-screen w-56 bg-[#000066] 
          ${isOpen ? "block" : "hidden"} md:block
        `}
      >
        <div className="hidden md:flex gap-2 items-center p-4 ml-3 ">
          <img
            src="/favicon.png"
            alt="favicon"
            className="w-6 h-6 mt-2 bg-white rounded-full "
          />
          <img
            src="/FooterImg.png"
            alt="Logo"
            className="w-20 h-8 mt-2 cursor-pointer"
          />
        </div>

        <h2 className="text-[10px] font-bold text-white px-6 mt-4 mb-3 uppercase">
          Menu
        </h2>

        <div>
          {menuitems.map((item, index) => (
            <NavLink to={item.path} key={index} className={linkClass}>
              <img src={item.image} alt={item.name} className="w-4 h-4" />
              <span className="text-white text-[14px] font-medium">
                {item.name}
              </span>
            </NavLink>
          ))}
        </div>
      </div>
    </>
  );
};

export default PatientSidebar;
