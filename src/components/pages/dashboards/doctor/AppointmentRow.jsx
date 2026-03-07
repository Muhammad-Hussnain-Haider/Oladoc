import React from "react";

const AppointmentRow = ({ name, status }) => (
  <div className="flex justify-between items-center py-2 border-b text-sm">
    <span>{name}</span>
    <span className="text-slate-500">{status}</span>
  </div>
);

export default AppointmentRow;
