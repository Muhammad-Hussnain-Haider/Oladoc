import React, { useState } from "react";
import PatientAppointmentModal from "./PatientAppointmentModal";

const PatientAppointment = () => {
  const [openAppointment, setOpenAppointment] = useState(false);

  const [appointments, setAppointments] = useState([
    {
      speciality: "Cardiology",
      doctor: "Dr. Smith",
      bookingMode: "Inperson",
      date: "2026-02-15",
      time: "11:45 AM",
    },
    {
      speciality: "Neurology",
      doctor: "Dr. Johnson",
      bookingMode: "Virtual",
      date: "2026-02-20",
      time: "02:30 PM",
    },
    {
      speciality: "Orthopedics",
      doctor: "Dr. Smith",
      bookingMode: "Inperson",
      date: "2026-02-25",
      time: "04:15 PM",
    },
  ]);

  const handleBookAppointment = (appointmentData) => {
    setAppointments([...appointments, appointmentData]);
    setOpenAppointment(false);
  };

  return (
    <div className=" bg-gray-100 ">
      <div className="fixed top-20 right-8 z-50">
        <button
          className="p-3 bg-[#ff9e15] text-white text-[16px] font-semibold rounded-lg shadow-lg hover:bg-[#e68a00] transition"
          onClick={() => setOpenAppointment(true)}
        >
          Book Appointment
        </button>
      </div>

      {openAppointment && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <div className="max-h-[110vh] p-4">
            <PatientAppointmentModal
              onClose={() => setOpenAppointment(false)}
              onBook={handleBookAppointment}
            />
          </div>
        </div>
      )}

      {appointments.length === 0 ? (
        <p className="text-gray-500">No appointments booked yet.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 fixed top-44 left-64 w-270">
          {appointments.map((appt, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-lg p-6 border-t-4 border-[#ff9e15] hover:shadow-xl transition transform hover:-translate-y-1"
            >
              <h2 className="text-lg font-semibold text-[#000066] mb-2">
                {appt.speciality} with {appt.doctor}
              </h2>
              <p className="text-sm text-gray-600">
                <strong>Booking Mode:</strong> {appt.bookingMode}
              </p>
              <p className="text-sm text-gray-600">
                <strong>Date:</strong> {appt.date}
              </p>
              <p className="text-sm text-gray-600">
                <strong>Time:</strong> {appt.time}
              </p>
              <p className="mt-3 text-sm text-green-600 font-semibold">
                Appointment Confirmed 
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default PatientAppointment;
