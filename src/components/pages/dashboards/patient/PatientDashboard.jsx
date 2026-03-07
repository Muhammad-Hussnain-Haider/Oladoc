import React, { useState } from "react";
import appointment from "../../../../assets/medical.png";
import medicalprescription from "../../../../assets/medical-prescription.png";
import medicalrecords from "../../../../assets/research.png";
import billing from "../../../../assets/invoice.png";
import profile from "../../../../assets/user.png";
import { Link } from "react-router-dom";
import PatientAppointmentModal from "./PatientAppointmentModal"; 

const PatientDashboard = () => {
  const [showModal, setShowModal] = useState(false);

  const menuItems = [
    {
      image: appointment,
      text: "My Appointments",
      onClick: () => setShowModal(true),
    },
    {
      image: medicalprescription,
      text: "My Prescriptions",
      link: "/patient/prescriptions",
    },
    {
      image: medicalrecords,
      text: "Lab Reports",
      link: "/patient/Labreports",
    },
    { image: billing, text: "My Billing", link: "/patient/billing" },
    { image: profile, text: "My Profile", link: "/patient/profile" },
  ];

  return (
    <div
      className="fixed top-12 left-64 px-8 py-8"
      style={{ width: "calc(100% - 300px)" }}
    >
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-[#000066]">Welcome Back 👋</h1>
        <p className="text-gray-600 mt-1">
          Manage your health records & appointments easily
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {menuItems.map((item, index) => {
          if (item.link) {
            return (
              <Link
                key={index}
                to={item.link}
                className="group relative rounded-2xl p-0.5 
                           bg-linear-to-br from-[#ff9e15] to-[#ffd38a]
                           hover:from-[#000066] hover:to-[#1a1a8a]
                           transition-all duration-500"
              >
                <div className="bg-white rounded-2xl p-6 h-full group-hover:bg-[#000066] transition">
                  <div className="flex justify-center">
                    <div className="bg-[#ff9e15] rounded-full p-4 shadow-md transition">
                      <img
                        src={item.image}
                        alt={item.text}
                        className="w-10 h-10"
                      />
                    </div>
                  </div>
                  <div className="text-center mt-4">
                    <h2 className="text-lg font-semibold text-[#000066] group-hover:text-white transition">
                      {item.text}
                    </h2>
                    <p className="text-sm text-[#ff9e15] mt-1">
                      Tap to explore
                    </p>
                  </div>
                </div>
              </Link>
            );
          }

          return (
            <div
              key={index}
              onClick={item.onClick}
              className="cursor-pointer group relative rounded-2xl p-0.5 
                         bg-linear-to-br from-[#ff9e15] to-[#ffd38a]
                         hover:from-[#000066] hover:to-[#1a1a8a]
                         transition-all duration-500"
            >
              <div className="bg-white rounded-2xl p-6 h-full group-hover:bg-[#000066] transition">
                <div className="flex justify-center">
                  <div className="bg-[#ff9e15] rounded-full p-4 shadow-md transition">
                    <img
                      src={item.image}
                      alt={item.text}
                      className="w-10 h-10"
                    />
                  </div>
                </div>
                <div className="text-center mt-4">
                  <h2 className="text-lg font-semibold text-[#000066] group-hover:text-white transition">
                    {item.text}
                  </h2>
                  <p className="text-sm text-[#ff9e15] mt-1">Tap to explore</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {showModal && (
        <PatientAppointmentModal onClose={() => setShowModal(false)} />
      )}
    </div>
  );
};

export default PatientDashboard;
