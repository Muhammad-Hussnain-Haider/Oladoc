import React from "react";

const AppointmentStats = ({ appointments }) => {
  const total = appointments.length;
  const done = appointments.filter((a) => a.status === "Done").length;
  const pending = appointments.filter((a) => a.status === "Pending").length;
  const virtual = appointments.filter((a) => a.type === "Virtual").length;
  const inPerson = appointments.filter((a) => a.type === "In-person").length;

  const stats = [
    {
      label: "Total Patients",
      value: total,
      border: "border-[#ff9e15]",
      text: "text-[#ff9e15]",
    },
    {
      label: "Done",
      value: done,
      border: "border-[#000066]",
      text: "text-[#000066]",
    },
    {
      label: "Pending",
      value: pending,
      border: "border-[#ff9e15]",
      text: "text-[#ff9e15]",
    },
    {
      label: "Virtual",
      value: virtual,
      border: "border-[#000066]",
      text: "text-[#000066]",
    },
    {
      label: "In-person",
      value: inPerson,
      border: "border-[#ff9e15]",
      text: "text-[#ff9e15]",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-6 w-7xl">
      {stats.map((stat) => (
        <div
          key={stat.label}
          className={`bg-white border-2 ${stat.border} rounded-xl p-6 shadow-sm hover:shadow-md transition-all duration-300 text-center`}
        >
          <p className={`text-3xl font-extrabold ${stat.text}`}>
            {stat.value}
          </p>
          <p className="text-sm mt-2 text-gray-600 font-medium">
            {stat.label}
          </p>
        </div>
      ))}
    </div>
  );
};

export default AppointmentStats;
