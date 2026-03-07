import React from "react";
import Header from "../Navbar/Header";
import { Outlet } from "react-router-dom";
import Sidebar from "../pages/dashboards/admin/Sidebar";
import Searchbar from "../pages/dashboards/admin/searchbar";
const LayoutAdmin = () => {
  return (
    <div>
      <div>
        <Searchbar/>
        <Sidebar />
      </div>
      <main>
        <Outlet />
      </main>
    </div>
  );
};

export default LayoutAdmin;
