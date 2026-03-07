import React from "react";

const PatientSearchbar = () => {
  return (
    <div className="p-3 fixed top-0 left-56  w-[calc(100%-14rem)] bg-white shadow-md z-50">
      <div className="flex justify-between items-center space-x-4">
    <h1 className="text-xl font-bold text-[#000066]">Patient Dashboard</h1>    
          <div className="md:hidden flex items-center">
            <button>
              <i className="fa-solid fa-magnifying-glass text-gray-700 text-xl"></i>
            </button>
          </div>

          <i className="fa-solid fa-circle-user text-2xl text-gray-700 mr-4"></i>
        </div>
      </div>
    
  );
};

export default PatientSearchbar;
