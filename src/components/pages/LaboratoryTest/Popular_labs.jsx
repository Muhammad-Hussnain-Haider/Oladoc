import React from "react";

const Popular_labs = () => {
  return (
    <div>
    <h2 className="ml-24 mb-6 font-semibold text-[22px]">Popular Labs</h2>
    <div className="flex gap-3">
      
      <div className="ml-24 bg-white p-4 w-76 h-32 mb-8 rounded-3xl shadow-[0_2px_4px_0_rgba(0,0,0,0.46)]">
        <div className="flex items-center gap-3">
          <img
            src="/PL.webp"
            alt="PopularLabImage"
            className="w-13 h-13 rounded-full border border-gray-300"
          />
          <p className="text-[16px] w-44 font-medium">
            Islamabad Diagnostic Center (IDC)
          </p>
        </div>
        <div className="mt-3 flex items-center space-x-2 relative">
          <i className="fa-solid fa-house text-[#2A872E] absolute px-2"></i>
          <span className="text-[#2A872E] bg-green-100 rounded-lg p-1 text-[13px] px-8">
            Free Home Sample
          </span>
        </div>
      </div>

      <div className="bg-white p-4 w-76 h-32 mb-8 rounded-3xl shadow-[0_2px_4px_0_rgba(0,0,0,0.46)]">
        <div className="flex items-center gap-3">
          <img
            src="/ChughtaiLab.webp"
            alt="PopularLabImage"
            className="w-13 h-13 rounded-full border border-gray-300"
          />
          <p className="text-[16px] w-44 font-medium">Chughtai Lab</p>
        </div>
        <div className="mt-3 flex items-center space-x-2 relative">
          <span className="text-[#000066] bg-green-100 rounded-lg p-1 text-[13px] px-6">
            20% off
          </span>
          <i className="fa-solid fa-house text-[#2A872E] absolute px-2"></i>
          <span className="text-[#2A872E] bg-green-100 rounded-lg p-1 text-[13px] px-4">
            Free Home Sample
          </span>
        </div>
      </div>
    </div>
    </div>
  );
};

export default Popular_labs;
