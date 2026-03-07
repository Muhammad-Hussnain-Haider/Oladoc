import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import dashboard from "../../../../assets/dashboard.png";
import patients from "../../../../assets/patient.png";
import calender from "../../../../assets/calendar.png";
import payment from "../../../../assets/payment.png";
import employee from "../../../../assets/employee.png";
import activity from "../../../../assets/activity.png";
import statistic from "../../../../assets/statistic.png";
import helpandcenter from "../../../../assets/helpandcenter.png";
import settings from "../../../../assets/settings.png";
import report from "../../../../assets/report.png";

const Sidebar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const menuitems = [
    { image: dashboard, name: "Dashboard", path: "/admin/admindashboard" },
    { image: patients, name: "Patients", path: "/admin/patient" },
    { image: calender, name: "Appointments", path: "/admin/appointment" },
    { image: payment, name: "Payments", path: "/payments" },
    { image: employee, name: "Employee", path: "/employee" },
    { image: activity, name: "Activity", path: "/activity" },
  ];

  const moremenuitems = [
    { image: statistic, name: "Statistic", path: "/statistic" },
    { image: helpandcenter, name: "Help & Support", path: "/help" },
    { image: settings, name: "Settings", path: "/settings" },
    { image: report, name: "Report", path: "/report" },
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
          <img src="/favicon.png" alt="favicon" className="w-6 h-6 mt-2 bg-white rounded-full " />
          <img src="/FooterImg.png" alt="Logo" className="w-20 h-8 mt-2 cursor-pointer" />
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

        <h2 className="text-[10px] font-bold text-white px-6 mt-6 mb-3 uppercase">
          More Menu
        </h2>

        <div>
          {moremenuitems.map((item, index) => (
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

export default Sidebar;
