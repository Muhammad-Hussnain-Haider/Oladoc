import React from "react";

const SurgeryBookingForm = () => {
  return (
    <div className="ml-12 sticky top-4 self-start mb-12">
      <div className="w-78.75 bg-[#eff0f3] rounded-xl p-6 shadow-lg">
        <h2 className="text-[18px] font-semibold text-[#000066] mb-6">
          Plan your Surgery with oladoc !
        </h2>

        <div className="mb-4 flex flex-col gap-2">
          <label className="text-sm font-medium flex gap-1">
            Patient Name<span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            placeholder="Enter patient name"
            className="w-full border border-gray-300 rounded-md px-3 py-4 text-sm bg-white"
          />
        </div>

        <div className="mb-4">
          <label className="flex gap-1 text-sm font-medium mb-1">
            Phone No<span className="text-red-500">*</span>
          </label>
          <input
            type="tel"
            placeholder="Enter phone no"
            className="w-full border border-gray-300 rounded-md px-3 py-4 text-sm bg-white"
          />
        </div>

        <div className="mb-4">
          <label className="flex gap-1 text-sm font-medium mb-1">
            City<span className="text-red-500">*</span>
          </label>
          <select className="w-full border border-gray-300 rounded-md px-3 py-4 text-sm bg-white">
            <option>Select City</option>
            <option>Karachi</option>
            <option>Lahore</option>
            <option>Islamabad</option>
          </select>
        </div>

        <div className="mb-6">
          <label className="flex gap-1 text-sm font-medium mb-1">
            Surgery<span className="text-red-500">*</span>
          </label>
          <select className="w-full border border-gray-300 rounded-md px-3 py-4 text-sm bg-white">
            <option>Select Surgery</option>
            <option>Gallbladder Surgery</option>
            <option>Hernia Surgery</option>
            <option>Appendix Surgery</option>
          </select>
        </div>

        <button className="w-full bg-[#000066] text-white font-medium py-4 rounded-md">
          Request Surgery Booking
        </button>
      </div>
    </div>
  );
};

export default SurgeryBookingForm;
