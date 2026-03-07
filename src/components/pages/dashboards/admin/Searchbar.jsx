import React, { useState } from "react";
import PatientForm from "./PatientForm";
import AppointmentForm from "./AppointmentForm";

const Searchbar = () => {
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const [open, setOpen] = useState(false);
  const [openAppointment, setOpenAppointment] = useState(false);

  return (
    <div className="p-3 fixed top-0 left-56 w-[calc(100%-14rem)] bg-white shadow-md z-50">
      <div className="flex justify-between items-center">
        <h1 className="text-xl font-bold text-[#000066]">
          Admin Dashboard
        </h1>

        <div className="flex items-center space-x-4">
          <div className="flex gap-4">
            <button
              className="bg-[#ff9e15] text-white px-4 py-1 rounded-md transition duration-200 cursor-pointer"
              onClick={() => setOpenAppointment(true)}
            >
              Appointment Form
            </button>

            {openAppointment && (
              <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
                <div className="max-h-[110vh] p-4">
                  <AppointmentForm onClose={() => setOpenAppointment(false)} />
                </div>
              </div>
            )}

            <button
              className="bg-[#000066] text-white px-4 py-1 rounded-md transition duration-200 cursor-pointer"
              onClick={() => setOpen(true)}
            >
              + Add Patient
            </button>

            {open && (
              <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
                <div className="max-h-[110vh] p-4">
                  <PatientForm onClose={() => setOpen(false)} />
                </div>
              </div>
            )}
          </div>

          <div className="hidden md:flex items-center relative w-64">
            <i className="fa-solid fa-magnifying-glass absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"></i>
            <input
              type="text"
              placeholder="Search..."
              className="w-full border border-gray-300 rounded-md px-10 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="md:hidden flex items-center">
            <button onClick={() => setMobileSearchOpen(true)}>
              <i className="fa-solid fa-magnifying-glass text-gray-700 text-xl"></i>
            </button>
          </div>

          <i className="fa-solid fa-circle-user text-2xl text-gray-700 mr-4"></i>
        </div>
      </div>

      {mobileSearchOpen && (
        <div className="md:hidden absolute top-full left-1/2 -translate-x-1/2 mt-4 w-11/12 max-w-sm">
          <div className="relative">
            <i className="fa-solid fa-magnifying-glass absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"></i>
            <input
              type="text"
              autoFocus
              placeholder="Search..."
              className="w-full border border-gray-300 rounded-md px-10 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button
              onClick={() => setMobileSearchOpen(false)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
            >
              ✕
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Searchbar;
