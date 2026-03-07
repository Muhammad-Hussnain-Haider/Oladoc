import React from "react";
import logo from "../../assets/Logo.png";
import { useNavigate } from "react-router-dom";
const Logo = () => {
const navigate = useNavigate();
  return (
    <div className="shrink-0">
      <img
        src={logo}
        alt="Logo"
        className="w-24 h-8 sm:w-28 sm:h-10 md:w-32 md:h-12 lg:w-22 lg:h-10 ml-3 cursor-pointer"
      onClick={() => navigate("/")}
      />
    </div>
  );
};

export default Logo;
