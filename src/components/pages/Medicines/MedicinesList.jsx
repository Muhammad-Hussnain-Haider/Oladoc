import React from "react";

const MedicinesList = ({ medicines }) => {
  if (!medicines || medicines.length === 0) {
    return <p className="text-gray-500 mt-4">No medicines available.</p>;
  }

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6 mt-5 ml-13 ">
      {medicines.map((med, index) => (
        <div
          key={index}
          className="border border-[#E5E5F0] p-4 shadow-sm bg-[#FFFFFF] transition w-[215.2px] h-36 rounded-[15px] flex flex-col justify-between"
        >
          <h3 className="font-semibold text-[#232426] text-[14px]">
            {med.name}
          </h3>

          <p className="text-[#878787] text-[12px] underline">{med.type}</p>

          <p className="text-[#232426] text-[12px] font-medium">
            Rs. {med.price}
          </p>
        </div>
      ))}
    </div>
  );
};

export default MedicinesList;
