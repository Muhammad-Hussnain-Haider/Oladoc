import React from "react";

const Header = () => (
  <div className="flex justify-between items-center bg-[#000066] text-white p-6 rounded-2xl shadow-lg mb-6">
    <h1 className="text-xl font-bold tracking-wide">Oladoc · Doctor Dashboard</h1>
    <div className="text-right">
      <p className="font-semibold">Dr. Omar Khan</p>
      <p className="text-sm text-gray-300">Cardiologist · Feb 9, 2026</p>
    </div>
  </div>
);

export default Header;
