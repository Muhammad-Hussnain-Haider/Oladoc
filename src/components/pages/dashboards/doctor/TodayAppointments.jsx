import React from "react";
import Button from "./ui/Button";
import AppointmentStats from "./AppointmentStats";

const TodayAppointments = () => {
  const appointments = [
    {
      mr: "MR001",
      name: "John Smith",
      status: "Done",
      type: "In-person",
      date: "Feb 9, 2026",
      time: "09:30 AM",
    },
    {
      mr: "MR002",
      name: "Maria Rodriguez",
      status: "Pending",
      type: "Virtual",
      date: "Feb 9, 2026",
      time: "10:00 AM",
    },
    {
      mr: "MR003",
      name: "Ahmed Hassan",
      status: "Pending",
      type: "In-person",
      date: "Feb 9, 2026",
      time: "10:30 AM",
    },
    {
      mr: "MR003",
      name: "Ahmed Hassan",
      status: "Pending",
      type: "In-person",
      date: "Feb 9, 2026",
      time: "10:30 AM",
    },
    {
      mr: "MR003",
      name: "Ahmed Hassan",
      status: "Pending",
      type: "In-person",
      date: "Feb 9, 2026",
      time: "10:30 AM",
    },
  ];

  return (
    <div className="flex flex-col gap-6 bg-[#f9f9f9] p-4 rounded-xl">
      <AppointmentStats appointments={appointments} />

      <h2 className="text-2xl font-bold text-[#000066]">
        Today's Appointments
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6  w-7xl">
        {appointments.map((a, index) => (
          <div
            key={index}
            className="flex flex-col p-5 rounded-xl border-t-4 border-[#ff9e15] shadow-md bg-white"
          >
            <div className="flex flex-col gap-1 mb-4">
              <p className="text-sm text-gray-700">
                <span className="font-semibold">MR No:</span> {a.mr}
              </p>
              <p className="text-sm text-gray-700">
                <span className="font-semibold">Patient:</span> {a.name}
              </p>
              <p className="text-sm text-gray-700">
                <span className="font-semibold">Type:</span> {a.type}
              </p>
              <p className="text-sm text-gray-700">
                <span className="font-semibold">Status:</span>{" "}
                <span
                  className={`${
                    a.status === "Done" ? "text-green-500" : "text-yellow-500"
                  } font-semibold`}
                >
                  {a.status}
                </span>
              </p>
              <p className="text-sm text-gray-700">
                <span className="font-semibold">Date:</span> {a.date}
              </p>
              <p className="text-sm text-gray-700">
                <span className="font-semibold">Time:</span> {a.time}
              </p>
            </div>

            <Button className="mt-auto bg-[#000066] text-white font-semibold px-6 py-3 rounded-lg hover:bg-[#ff9e15] transition">
              Start Consultation
            </Button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TodayAppointments;
