import React from "react";
import PatientSidebar from "../pages/dashboards/patient/PatientSideBar.jsx";
import { Outlet } from "react-router-dom";
import PatientSearchbar from "../pages/dashboards/patient/PatientSearchbar.jsx";

const LayoutPatient = () => {
  return (
    <div>
      <div>
        <PatientSearchbar />
        <PatientSidebar />
      </div>
      <main>
        <Outlet />
      </main>
    </div>
  );
};

export default LayoutPatient;
