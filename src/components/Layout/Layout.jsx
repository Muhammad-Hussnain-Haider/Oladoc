import React from "react";
import Header from "../Navbar/Header";
import { Outlet } from "react-router-dom";
import Footer from "../Footer/Footer";
const Layout = () => {
  return (
    <div>
      <div>
        <Header />
      </div>
      <main>
        <Outlet />
      </main>
      <div>
        <Footer />
      </div>
    </div>
  );
};

export default Layout;
