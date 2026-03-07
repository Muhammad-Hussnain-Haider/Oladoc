import React from "react";
import LabOrder from "../../../assets/lab-order.jpg";
import LabHome from "../../../assets/lab-home.jpg";
const LabCard = () => {
  return (
    <div className="ml-24 mt-6 rounded-3xl flex gap-5">
      <div className="bg-white  flex items-center gap-6  rounded-md w-142 h-48 shadow-[0_2px_4px_0_rgba(0,0,0,0.46)]">
        <img
          src={LabOrder}
          alt="LabOrder"
          className="w-54 h-48 object-cover rounded-tl-md rounded-bl-md "
        />

        <div className="flex flex-col justify-center">
          <h4 className="text-black text-[22px] font-semibold mb-2">
            Order in Seconds
          </h4>
          <p className="text-gray-400 text-[15px] mb-4">
            Upload Prescription and Book Test
          </p>
          <button className="bg-white text-[#FF9E15] text-[14px] font-semibold  py-1 rounded-lg  transition border border-[#FF9E15]">
            Upload Prescription
          </button>
        </div>
      </div>

      <div className="bg-white mb-14 flex items-center gap-6  rounded-md w-142 shadow-[0_2px_4px_0_rgba(0,0,0,0.46)]">
        <img
          src={LabHome}
          alt="LabHome"
          className="w-54 h-48 object-cover rounded-tl-md rounded-bl-md  "
        />

        <div className="flex flex-col justify-center">
          <h4 className="text-black text-[22px] font-semibold  mb-2">
            Home Sample Collection
          </h4>
          <p className="text-gray-400 text-sm mb-4">
            Book Free Home Sample Collection
          </p>
          <button className="bg-white text-[#2A872E] font-semibold py-1 text-[14px] rounded-lg border border-[#2A872E] transition">
            Upload Prescription
          </button>
        </div>
      </div>
    </div>
  );
};
export default LabCard;
