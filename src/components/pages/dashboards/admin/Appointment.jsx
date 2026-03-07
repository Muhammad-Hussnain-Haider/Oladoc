import React from "react";
import AppointmentForm from "./AppointmentForm";
import { useState } from "react";
import AppointmentList from "./AppointmentList";
const Appointment = () => {
  const [openAppointment, setOpenAppointment] = useState(false);
  return (
    <div>
      <div className=" fixed top-18 right-8">
        <button
          className="p-2 bg-[#ff9e15] text-white  text-[16px] font-semibold rounded-lg "
          onClick={() => setOpenAppointment(true)}
        >
          Appointment Form
        </button>
        {openAppointment && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
            <div className="max-h-[110vh]  p-4">
              <AppointmentForm onClose={() => setOpenAppointment(false)} />
            </div>
          </div>
        )}
      </div>
      <AppointmentList />
    </div>
  );
};

export default Appointment;
