import React from "react";
import Header from "./Header";
import TodayAppointments from "./TodayAppointments";

const DoctorDashboard = () => (
  <div className="p-6 bg-gray-50 min-h-screen space-y-6">
    <Header />

    <div className="grid md:grid-cols-2 gap-6">
      <TodayAppointments />
    </div>
  </div>
);

export default DoctorDashboard;
