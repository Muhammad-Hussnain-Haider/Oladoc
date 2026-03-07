import React from "react";
import Logo from "./Logo";
import Navbar from "./Navbar";
import HeaderButton from "./HeaderButton";

const Header = () => {
  return (
    <header className="flex flex-wrap md:flex-nowrap items-center gap-4 md:gap-8 w-full px-4 py-3.5 bg-white shadow-[0_2px_4px_0_rgba(0,0,0,0.15)] relative z-10">
      <Logo />
      <Navbar />
      <div className="ml-auto">
        <HeaderButton />
      </div>
    </header>
  );
};

export default Header;
